import * as pdfjsLib from 'pdfjs-dist';

// Configure pdfjs worker
// Using CDN fallback or local bundle
if (typeof window !== 'undefined') {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version || '4.10.38'}/build/pdf.worker.min.mjs`;
  } catch (e) {
    console.warn('PDF.js worker setup warning:', e);
  }
}

export interface TextItemWithBounds {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
}

export interface ExtractedPageData {
  pageNumber: number;
  textItems: TextItemWithBounds[];
  fullText: string;
  lines: string[];
  width: number;
  height: number;
}

export interface ExtractionProgressCallback {
  (progress: {
    currentPage: number;
    totalPages: number;
    percent: number;
    stage: 'loading' | 'extracting' | 'processing';
  }): void;
}

/**
 * Extracts structured text and layout coordinates from PDF file up to 1000 pages
 */
export async function extractPdfData(
  fileData: ArrayBuffer | Uint8Array,
  pageRange?: { start?: number; end?: number },
  onProgress?: ExtractionProgressCallback,
  maxPagesAllowed = 1000
): Promise<{ pages: ExtractedPageData[]; totalPages: number }> {
  const loadingTask = pdfjsLib.getDocument({
    data: fileData,
    cMapUrl: 'https://unpkg.com/pdfjs-dist@4.10.38/cmaps/',
    cMapPacked: true,
    enableXfa: true,
  });

  const pdfDocument = await loadingTask.promise;
  const totalPages = pdfDocument.numPages;

  const startPage = Math.max(1, pageRange?.start || 1);
  const endPage = Math.min(totalPages, Math.min(pageRange?.end || totalPages, startPage + maxPagesAllowed - 1));

  const pagesToExtractCount = endPage - startPage + 1;
  const extractedPages: ExtractedPageData[] = [];

  for (let pageNum = startPage; pageNum <= endPage; pageNum++) {
    const page = await pdfDocument.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.0 });
    const textContent = await page.getTextContent();

    const textItems: TextItemWithBounds[] = [];

    for (const item of textContent.items) {
      if ('str' in item && item.str.trim().length > 0) {
        // PDF coordinates: transform matrix [scaleX, skewY, skewX, scaleY, transX, transY]
        const tx = item.transform[4];
        const ty = viewport.height - item.transform[5]; // Invert Y for top-down coordinates
        textItems.push({
          str: item.str,
          x: tx,
          y: ty,
          width: item.width || 0,
          height: item.height || Math.abs(item.transform[3]) || 10,
          fontName: item.fontName || '',
        });
      }
    }

    // Sort items visually: first by Y coordinate (grouping items on approximately the same line), then by X
    textItems.sort((a, b) => {
      const yDiff = a.y - b.y;
      if (Math.abs(yDiff) > 4) {
        return yDiff;
      }
      return a.x - b.x;
    });

    // Group items into lines
    const lineMap: Map<number, TextItemWithBounds[]> = new Map();
    for (const item of textItems) {
      // Find existing line bucket within 4px tolerance
      let foundLineY: number | null = null;
      for (const lineY of lineMap.keys()) {
        if (Math.abs(lineY - item.y) <= 4) {
          foundLineY = lineY;
          break;
        }
      }

      if (foundLineY !== null) {
        lineMap.get(foundLineY)!.push(item);
      } else {
        lineMap.set(item.y, [item]);
      }
    }

    // Sort lines by Y and assemble lines
    const sortedLineEntries = Array.from(lineMap.entries()).sort((a, b) => a[0] - b[0]);
    const lines: string[] = [];

    for (const [, items] of sortedLineEntries) {
      // Sort items within line left-to-right
      items.sort((a, b) => a.x - b.x);

      // Join items with appropriate spacing
      let lineStr = '';
      let lastX = 0;
      for (const it of items) {
        if (lineStr === '') {
          lineStr = it.str;
          lastX = it.x + it.width;
        } else {
          // If there's a noticeable gap, add space or tab
          const gap = it.x - lastX;
          if (gap > 12) {
            lineStr += '    ' + it.str;
          } else if (gap > 2) {
            lineStr += ' ' + it.str;
          } else {
            lineStr += it.str;
          }
          lastX = it.x + it.width;
        }
      }
      if (lineStr.trim().length > 0) {
        lines.push(lineStr);
      }
    }

    const fullText = lines.join('\n');

    extractedPages.push({
      pageNumber: pageNum,
      textItems,
      fullText,
      lines,
      width: viewport.width,
      height: viewport.height,
    });

    if (onProgress) {
      const processedSoFar = pageNum - startPage + 1;
      const pct = Math.round((processedSoFar / pagesToExtractCount) * 100);
      onProgress({
        currentPage: pageNum,
        totalPages,
        percent: pct,
        stage: 'extracting',
      });
    }

    // Brief timeout every 10 pages for unblocking UI thread on massive 1000-page documents
    if (pageNum % 10 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  return {
    pages: extractedPages,
    totalPages,
  };
}
