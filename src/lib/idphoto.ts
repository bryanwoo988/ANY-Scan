// Laying out N copies of an ID photo on printable paper, at actual size.

export type Paper = 'a4' | '4r'

/** Paper size in mm, plus the outer margin and the gap between copies (room to cut). */
export const PAPERS: Record<Paper, { mm: [number, number]; margin: number; gap: number }> = {
  a4: { mm: [210, 297], margin: 10, gap: 3 },
  '4r': { mm: [152.4, 101.6], margin: 3, gap: 2 }, // 6×4", landscape
}

export const MAX_COPIES = 99

export function clampCopies(n: number): number {
  return Number.isFinite(n) ? Math.min(MAX_COPIES, Math.max(1, Math.floor(n))) : 1
}

/** How many copies fit on one sheet, in columns and rows. */
export function grid(paper: Paper, photo: readonly [number, number]): { cols: number; rows: number } {
  const p = PAPERS[paper]
  const fit = (space: number, size: number) => Math.max(1, Math.floor((space - 2 * p.margin + p.gap) / (size + p.gap)))
  return { cols: fit(p.mm[0], photo[0]), rows: fit(p.mm[1], photo[1]) }
}

/**
 * Top-left corners (mm) of each copy, one array per sheet. Copies fill rows left to right; the block of
 * copies on each sheet is centred, so a single copy sits in the middle of the page.
 */
export function layoutSheets(paper: Paper, photo: readonly [number, number], copies: number): { x: number; y: number }[][] {
  const p = PAPERS[paper]
  const { cols, rows } = grid(paper, photo)
  const perSheet = cols * rows
  const sheets: { x: number; y: number }[][] = []
  for (let left = clampCopies(copies); left > 0; left -= perSheet) {
    const n = Math.min(left, perSheet)
    const usedCols = Math.min(n, cols)
    const usedRows = Math.ceil(n / cols)
    const x0 = (p.mm[0] - (usedCols * photo[0] + (usedCols - 1) * p.gap)) / 2
    const y0 = (p.mm[1] - (usedRows * photo[1] + (usedRows - 1) * p.gap)) / 2
    sheets.push(
      Array.from({ length: n }, (_, i) => ({
        x: x0 + (i % cols) * (photo[0] + p.gap),
        y: y0 + Math.floor(i / cols) * (photo[1] + p.gap),
      })),
    )
  }
  return sheets
}
