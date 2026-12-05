import { describe, expect, it } from 'vitest'
import { clampCopies, grid, layoutSheets, PAPERS } from './idphoto'

const MY: [number, number] = [35, 50]

describe('ID photo layout', () => {
  it('puts a single copy in the middle of the A4 page', () => {
    const [[pos]] = layoutSheets('a4', MY, 1)
    expect(pos.x + MY[0] / 2).toBeCloseTo(105)
    expect(pos.y + MY[1] / 2).toBeCloseTo(148.5)
  })

  it('never gives fewer than one copy', () => {
    expect(clampCopies(0)).toBe(1)
    expect(clampCopies(-3)).toBe(1)
    expect(clampCopies(NaN)).toBe(1)
    expect(clampCopies(2.7)).toBe(2)
    expect(layoutSheets('a4', MY, 0).flat()).toHaveLength(1)
  })

  it('fits 5×5 Malaysian passport photos on A4 and 4 on 4R', () => {
    expect(grid('a4', MY)).toEqual({ cols: 5, rows: 5 })
    expect(grid('4r', MY)).toEqual({ cols: 4, rows: 1 })
  })

  it('spills onto more sheets and keeps every copy on the paper without overlap', () => {
    for (const paper of ['a4', '4r'] as const) {
      const per = grid(paper, MY).cols * grid(paper, MY).rows
      const sheets = layoutSheets(paper, MY, per + 1)
      expect(sheets.map((s) => s.length)).toEqual([per, 1])
      const [W, H] = PAPERS[paper].mm
      for (const s of sheets)
        for (const { x, y } of s) {
          expect(x).toBeGreaterThanOrEqual(0)
          expect(y).toBeGreaterThanOrEqual(0)
          expect(x + MY[0]).toBeLessThanOrEqual(W)
          expect(y + MY[1]).toBeLessThanOrEqual(H)
        }
      const a = sheets[0][0]
      const b = sheets[0][1]
      expect(b.x - a.x).toBeGreaterThanOrEqual(MY[0])
    }
  })
})
