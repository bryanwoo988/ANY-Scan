import { useEffect, useRef, useState } from 'react'
import { CropEditor } from '../components/CropEditor'
import { Icon } from '../components/Icon'
import { Empty, Screen } from '../components/ui'
import { createDoc, defaultDocName } from '../lib/db'
import { safeFileName } from '../lib/export'
import { clampCopies, grid, layoutSheets, MAX_COPIES, PAPERS, type Paper } from '../lib/idphoto'
import { shareOrDownload } from '../lib/share'
import { applyFilter, blobToCanvas, canvasToBlob, createCanvas, ctx2d, fullQuad, rotateCanvas, rotateQuad, warpPerspective, type Quad } from '../lib/image'
import { detectDocument } from '../lib/detect'
import { useApp } from '../state'

// ---------------------------------------------------------------- ID card (front + back on one A4 page)

const A4 = { w: 2480, h: 3508 } // 300 dpi
const CARD_MM = { w: 85.6, h: 53.98 } // ISO/IEC 7810 ID-1 (MyKad, bank cards, driving licences)
const PX_PER_MM = A4.w / 210

type Side = { src: HTMLCanvasElement; quad: Quad } | null

async function sideFromFile(f: File): Promise<NonNullable<Side>> {
  const src = await blobToCanvas(f)
  return { src, quad: detectDocument(src) ?? fullQuad(src.width, src.height) }
}

/** `files`: front (and optionally back) photos already taken with the in-app camera. */
export function IdCardScreen({ files }: { files?: File[] }) {
  const { t, pickFiles, setBusy, replace, toast } = useApp()
  const [sides, setSides] = useState<[Side, Side]>([null, null])
  const [editing, setEditing] = useState<0 | 1 | null>(null)

  useEffect(() => {
    if (!files?.length) return
    Promise.all(files.slice(0, 2).map(sideFromFile)).then((s) => setSides([s[0] ?? null, s[1] ?? null]))
  }, [files])

  const capture = (i: 0 | 1, camera: boolean) =>
    pickFiles({ accept: 'image/*', capture: camera }).then(async (f) => {
      if (!f.length) return
      const side = await sideFromFile(f[0])
      setSides((s) => (i === 0 ? [side, s[1]] : [s[0], side]))
      setEditing(i)
    })

  const save = async () => {
    setBusy({ text: t('saving') })
    try {
      const page = createCanvas(A4.w, A4.h)
      const ctx = ctx2d(page)
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, A4.w, A4.h)
      const cw = CARD_MM.w * PX_PER_MM
      const ch = CARD_MM.h * PX_PER_MM
      const present = sides.filter((s): s is NonNullable<Side> => !!s)
      present.forEach((s, i) => {
        let card = applyFilter(warpPerspective(s.src, s.quad, 1600), 'enhance')
        if (card.height > card.width) card = rotateCanvas(card, -90)
        const y = present.length === 1 ? (A4.h - ch) / 2 : A4.h * (i === 0 ? 0.3 : 0.7) - ch / 2
        ctx.drawImage(card, (A4.w - cw) / 2, y, cw, ch)
      })
      const doc = await createDoc(defaultDocName(t('tool.idCard')), [{ blob: await canvasToBlob(page, 'image/jpeg', 0.92), w: A4.w, h: A4.h }])
      toast(t('saved'))
      replace('doc', { id: doc.id })
    } catch (e) {
      console.error(e)
      toast(t('saveFailed'))
    } finally {
      setBusy(null)
    }
  }

  if (editing != null && sides[editing]) {
    const s = sides[editing]!
    const set = (v: NonNullable<Side>) => setSides((cur) => (editing === 0 ? [v, cur[1]] : [cur[0], v]))
    return (
      <Screen
        title={editing === 0 ? t('cardFront') : t('cardBack')}
        className="dark-screen"
        onBack={() => setEditing(null)}
        footer={
          <div className="toolbar">
            <button onClick={() => set({ src: rotateCanvas(s.src, 90), quad: rotateQuad(s.quad, s.src.width, s.src.height, 90) })}>
              <Icon name="rotateR" />
              <span>{t('rotate')}</span>
            </button>
            <button onClick={() => set({ ...s, quad: fullQuad(s.src.width, s.src.height) })}>
              <Icon name="scan" />
              <span>{t('fullImage')}</span>
            </button>
            <button className="accent" onClick={() => setEditing(null)}>
              <Icon name="check" />
              <span>{t('done')}</span>
            </button>
          </div>
        }
      >
        <CropEditor src={s.src} quad={s.quad} onChange={(q) => set({ ...s, quad: q })} />
      </Screen>
    )
  }

  return (
    <Screen
      title={t('tool.idCard')}
      footer={
        <button className="btn primary block" disabled={!sides[0]} onClick={save}>
          <Icon name="check" /> {t('save')}
        </button>
      }
    >
      <div className="pad stack">
        <p className="muted">{t('idCardHint')}</p>
        {([0, 1] as const).map((i) => (
          <SideCard key={i} label={i === 0 ? t('cardFront') : t('cardBack')} side={sides[i]} onCamera={() => capture(i, true)} onAlbum={() => capture(i, false)} onEdit={() => setEditing(i)} />
        ))}
      </div>
    </Screen>
  )
}

function SideCard({ label, side, onCamera, onAlbum, onEdit }: { label: string; side: Side; onCamera: () => void; onAlbum: () => void; onEdit: () => void }) {
  const { t } = useApp()
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if (side) setUrl(warpPerspective(side.src, side.quad, 600).toDataURL('image/jpeg', 0.8))
  }, [side])
  return (
    <div className="id-side">
      <div className="id-slot" onClick={side ? onEdit : onCamera}>
        {side && url ? <img src={url} alt="" /> : <Icon name="idcard" size={48} stroke={1.2} />}
        <span className="id-label">{label}</span>
      </div>
      <div className="row gap">
        <button className="btn soft grow" onClick={onCamera}>
          <Icon name="camera" /> {t('takePhoto')}
        </button>
        <button className="btn soft grow" onClick={onAlbum}>
          <Icon name="image" /> {t('album')}
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- ID photo

export const PHOTO_SIZES = [
  { id: 'my', mm: [35, 50], label: 'size.my' },
  { id: 'intl', mm: [35, 45], label: 'size.intl' },
  { id: 'us', mm: [51, 51], label: 'size.us' },
  { id: 'cn', mm: [33, 48], label: 'size.cn' },
  { id: '1in', mm: [25, 35], label: 'size.1in' },
  { id: '2in', mm: [35, 49], label: 'size.2in' },
] as const

export function IdPhotoScreen({ file }: { file: File }) {
  const { t, setBusy, replace, toast } = useApp()
  const [src, setSrc] = useState<HTMLCanvasElement>()
  const [sizeId, setSizeId] = useState<(typeof PHOTO_SIZES)[number]['id']>('my')
  const [zoom, setZoom] = useState(1)
  const [off, setOff] = useState({ x: 0, y: 0 }) // centre offset in source px
  const [paper, setPaper] = useState<Paper>('a4')
  const [copies, setCopies] = useState(1)
  const [copiesText, setCopiesText] = useState('1')
  const stageRef = useRef<HTMLDivElement>(null)
  const prevRef = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{ x: number; y: number; off: { x: number; y: number } } | null>(null)
  const size = PHOTO_SIZES.find((s) => s.id === sizeId)!
  const ratio = size.mm[0] / size.mm[1]

  useEffect(() => {
    blobToCanvas(file).then(setSrc)
  }, [file])

  /** Source rectangle that is visible in the frame. */
  const view = () => {
    if (!src) return { x: 0, y: 0, w: 1, h: 1 }
    let w = src.width
    let h = w / ratio
    if (h > src.height) {
      h = src.height
      w = h * ratio
    }
    w /= zoom
    h /= zoom
    return { x: src.width / 2 - w / 2 + off.x, y: src.height / 2 - h / 2 + off.y, w, h }
  }

  /** Draws the framed photo into `c`, resizing it to `outW` wide. */
  const drawView = (c: HTMLCanvasElement, outW: number): HTMLCanvasElement => {
    const v = view()
    const outH = Math.round(outW / ratio)
    if (c.width !== outW || c.height !== outH) {
      c.width = outW
      c.height = outH
    }
    const ctx = ctx2d(c)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, outW, outH)
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(src!, v.x, v.y, v.w, v.h, 0, 0, outW, outH)
    return c
  }
  const render = (outW: number) => drawView(createCanvas(1, 1), outW)

  useEffect(() => {
    const pc = prevRef.current
    if (!pc || !src) return
    // At most one redraw per screen frame while dragging (pointer events can arrive at 120 Hz).
    const id = requestAnimationFrame(() => drawView(pc, 600))
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, zoom, off, sizeId])

  const DPMM = 300 / 25.4
  const renderSingle = () => render(Math.round(size.mm[0] * DPMM))

  /**
   * One 300 dpi JPEG per sheet, with the copies at actual size and a faint outline to cut along. Sheets are drawn
   * one at a time, and every full sheet is the same, so at most two are ever drawn: 99 copies on 4R paper is 50
   * sheets, which held as canvases at once would pass the canvas memory limit on iPhone.
   */
  const sheetBlobs = async (single: HTMLCanvasElement): Promise<{ blobs: Blob[]; w: number; h: number }> => {
    const w = Math.round(PAPERS[paper].mm[0] * DPMM)
    const h = Math.round(PAPERS[paper].mm[1] * DPMM)
    const byCount = new Map<number, Blob>()
    const blobs: Blob[] = []
    for (const spots of layoutSheets(paper, size.mm, copies)) {
      let blob = byCount.get(spots.length)
      if (!blob) {
        const sheet = createCanvas(w, h)
        const ctx = ctx2d(sheet)
        ctx.fillStyle = '#fff'
        ctx.fillRect(0, 0, w, h)
        ctx.strokeStyle = '#cccccc'
        ctx.lineWidth = 2
        for (const { x, y } of spots) {
          const px = Math.round(x * DPMM)
          const py = Math.round(y * DPMM)
          ctx.drawImage(single, px, py)
          ctx.strokeRect(px - 1, py - 1, single.width + 2, single.height + 2)
        }
        blob = await canvasToBlob(sheet, 'image/jpeg', 0.95)
        sheet.width = sheet.height = 0 // frees the memory now on iOS, rather than at garbage collection
        byCount.set(spots.length, blob)
      }
      blobs.push(blob)
    }
    return { blobs, w, h }
  }

  // Built files are kept so that a second tap can share them (iOS only opens the share sheet right after a tap).
  const built = useRef<{ key: string; files: { blob: Blob; name: string }[] } | null>(null)
  const settingsKey = `${zoom}|${off.x}|${off.y}|${sizeId}|${paper}|${copies}`

  const generate = async (format: 'pdf' | 'jpg') => {
    if (!src) return
    const key = `${format}|${settingsKey}`
    if (built.current?.key !== key) {
      setBusy({ text: t('generating') })
      try {
        const { blobs } = await sheetBlobs(renderSingle())
        const base = safeFileName(`${t('tool.idPhoto')} ${size.mm[0]}x${size.mm[1]}mm x${copies}`)
        let files: { blob: Blob; name: string }[]
        if (format === 'pdf') {
          const { PDFDocument } = await import('@cantoo/pdf-lib')
          const pdf = await PDFDocument.create()
          pdf.setProducer('AnyScan')
          pdf.setCreator('AnyScan')
          const [wPt, hPt] = PAPERS[paper].mm.map((mm) => (mm / 25.4) * 72)
          // Identical sheets share one embedded image, so 50 sheets cost little more than one.
          const images = new Map<Blob, Awaited<ReturnType<typeof pdf.embedJpg>>>()
          for (const b of blobs) {
            let img = images.get(b)
            if (!img) images.set(b, (img = await pdf.embedJpg(new Uint8Array(await b.arrayBuffer()))))
            pdf.addPage([wPt, hPt]).drawImage(img, { x: 0, y: 0, width: wPt, height: hPt })
          }
          files = [{ blob: new Blob([(await pdf.save()) as BlobPart], { type: 'application/pdf' }), name: `${base}.pdf` }]
        } else {
          files = blobs.map((blob, i) => ({ blob, name: blobs.length > 1 ? `${base}_${i + 1}.jpg` : `${base}.jpg` }))
        }
        built.current = { key, files }
      } catch (e) {
        console.error(e)
        toast(t('exportFailed'))
        return
      } finally {
        setBusy(null)
      }
    }
    await shareOrDownload(built.current.files, t('tool.idPhoto')).catch(() => toast(t('idPhotoTapAgain')))
  }

  const save = async () => {
    if (!src) return
    setBusy({ text: t('saving') })
    try {
      const single = renderSingle()
      const { blobs, w, h } = await sheetBlobs(single)
      const pages = [{ blob: await canvasToBlob(single, 'image/jpeg', 0.95), w: single.width, h: single.height }, ...blobs.map((blob) => ({ blob, w, h }))]
      const d = await createDoc(defaultDocName(t('tool.idPhoto')), pages)
      toast(t('saved'))
      replace('doc', { id: d.id })
    } catch (e) {
      console.error(e)
      toast(t('saveFailed'))
    } finally {
      setBusy(null)
    }
  }

  const setCount = (n: number) => {
    const c = clampCopies(n)
    setCopies(c)
    setCopiesText(String(c))
  }
  const { cols, rows } = grid(paper, size.mm)
  const perSheet = cols * rows
  const sheetCount = Math.ceil(copies / perSheet)

  if (!src) return <Screen title={t('tool.idPhoto')}>{<Empty icon="idphoto" text={t('processing')} />}</Screen>

  return (
    <Screen
      title={t('tool.idPhoto')}
      footer={
        <div className="footer-actions">
          <div className="row gap">
            <button className="btn primary grow" onClick={() => generate('pdf')}>
              <Icon name="pdf" /> {t('idPhotoMakePdf')}
            </button>
            <button className="btn soft grow" onClick={() => generate('jpg')}>
              <Icon name="image" /> {t('idPhotoMakeJpg')}
            </button>
          </div>
          <button className="btn soft block" onClick={save}>
            <Icon name="check" /> {t('idPhotoSaveToApp')}
          </button>
        </div>
      }
    >
      <div className="pad stack">
        <div
          ref={stageRef}
          className="idphoto-stage"
          style={{ aspectRatio: `${ratio}` }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX, y: e.clientY, off }
          }}
          onPointerMove={(e) => {
            const d = drag.current
            if (!d) return
            const r = stageRef.current!.getBoundingClientRect()
            const v = view()
            const k = v.w / r.width
            setOff({ x: d.off.x - (e.clientX - d.x) * k, y: d.off.y - (e.clientY - d.y) * k })
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          <canvas ref={prevRef} />
          <svg className="face-guide" viewBox="0 0 100 140" preserveAspectRatio="none">
            <ellipse cx="50" cy="56" rx="24" ry="32" fill="none" stroke="rgba(255,255,255,.8)" strokeDasharray="3 3" strokeWidth="0.8" />
          </svg>
        </div>
        <p className="muted small center-text">{t('idPhotoHint')}</p>
        <label className="slider">
          <span>{t('zoom')}</span>
          <input type="range" min={1} max={4} step={0.01} value={zoom} onChange={(e) => setZoom(+e.target.value)} />
        </label>
        <div className="chip-row">
          {PHOTO_SIZES.map((s) => (
            <button key={s.id} className={`chip ${s.id === sizeId ? 'on' : ''}`} onClick={() => setSizeId(s.id)}>
              {t(s.label)} · {s.mm[0]}×{s.mm[1]}mm
            </button>
          ))}
        </div>
        <div className="row gap">
          <span className="muted">{t('paper')}</span>
          <div className="chip-row">
            {(['a4', '4r'] as const).map((p) => (
              <button key={p} className={`chip ${paper === p ? 'on' : ''}`} onClick={() => setPaper(p)}>
                {p === 'a4' ? 'A4' : '4R (6×4")'}
              </button>
            ))}
          </div>
        </div>
        <div className="row gap">
          <span className="muted">{t('copies')}</span>
          <div className="stepper">
            <button className="btn soft" aria-label="−" disabled={copies <= 1} onClick={() => setCount(copies - 1)}>
              −
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_COPIES}
              value={copiesText}
              onChange={(e) => {
                const v = e.target.value
                if (v === '') return setCopiesText(v)
                const n = clampCopies(+v)
                setCopies(n)
                setCopiesText(+v > MAX_COPIES ? String(n) : v)
              }}
              onBlur={() => setCopiesText(String(copies))}
            />
            <button className="btn soft" aria-label="+" disabled={copies >= MAX_COPIES} onClick={() => setCount(copies + 1)}>
              +
            </button>
          </div>
        </div>
        <p className="muted small">{t('idPhotoLayout', { n: perSheet, sheets: sheetCount })}</p>
        {sheetCount > 1 && <p className="muted small">{t('idPhotoManySheets')}</p>}
        <p className="muted small">{t('idPhotoNote')}</p>
      </div>
    </Screen>
  )
}
