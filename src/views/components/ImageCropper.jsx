import { useRef, useState, useCallback, useEffect } from 'react'
import { Button, Group, SegmentedControl, Stack, Box } from '@mantine/core'

const DISPLAY_W = 320
const MIN_SIZE = 40

export default function ImageCropper({ src, onReady }) {
  const [mode, setMode] = useState('rect')                 // 'rect' | 'circle'
  const [imgSize, setImgSize] = useState({ w: 0, h: 0 })   // natural pixels
  const [sel, setSel] = useState(null)                     // { x, y, w, h } in display px
  const [drag, setDrag] = useState(null)                   // { kind, start }
  const imgRef = useRef(null)

  // ---- load natural size, init selection ----
  useEffect(() => {
    const img = imgRef.current
    if (!img) return
    const init = () => {
      const w = img.naturalWidth, h = img.naturalHeight
      if (!w || !h) return
      setImgSize({ w, h })
      const dispH = (DISPLAY_W * h) / w
      const side = Math.min(DISPLAY_W, dispH) * 0.7
      setSel({
        x: (DISPLAY_W - side) / 2,
        y: (dispH - side) / 2,
        w: side,
        h: side,
      })
    }
    if (img.complete) init()
    else img.addEventListener('load', init)
    return () => img.removeEventListener('load', init)
  }, [src])

  const dispH = imgSize.w ? (DISPLAY_W * imgSize.h) / imgSize.w : 0

  // ---- drag listeners on window (smooth even outside the box) ----
  useEffect(() => {
    if (!drag) return
    const onMove = (e) => {
      const dx = e.clientX - drag.start.x
      const dy = e.clientY - drag.start.y
      const s = drag.start.sel
      let { x, y, w, h } = s

      if (drag.kind === 'move') {
        x = clamp(s.x + dx, 0, DISPLAY_W - s.w)
        y = clamp(s.y + dy, 0, dispH - s.h)
      } else {
        let nx = s.x, ny = s.y, nw = s.w, nh = s.h

        if (drag.kind.includes('e')) {
          nw = clamp(s.w + dx, MIN_SIZE, DISPLAY_W - s.x)
        }
        if (drag.kind.includes('s')) {
          nh = clamp(s.h + dy, MIN_SIZE, dispH - s.y)
        }
        if (drag.kind.includes('w')) {
          const maxLeft = s.x + s.w - MIN_SIZE
          nx = clamp(s.x + dx, 0, maxLeft)
          nw = s.w - (nx - s.x)
        }
        if (drag.kind.includes('n')) {
          const maxTop = s.y + s.h - MIN_SIZE
          ny = clamp(s.y + dy, 0, maxTop)
          nh = s.h - (ny - s.y)
        }

        // circle: force square, keep opposite corner anchored, clamp inside image
        if (mode === 'circle') {
          let side = Math.min(nw, nh)
          if (drag.kind.includes('w')) nx = s.x + s.w - side
          if (drag.kind.includes('n')) ny = s.y + s.h - side
          side = Math.min(side, DISPLAY_W - nx, dispH - ny)
          side = Math.max(side, MIN_SIZE)
          nw = nh = side
        }

        x = nx; y = ny; w = nw; h = nh
      }

      setSel({ x, y, w, h })
    }
    const onUp = () => setDrag(null)

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [drag, mode, dispH])

  // ---- start a drag (move or corner) ----
  const startDrag = (e, kind) => {
    if (!sel) return
    e.preventDefault()
    e.stopPropagation()
    setDrag({ kind, start: { x: e.clientX, y: e.clientY, sel: { ...sel } } })
  }

  // ---- mode switch: snap to square when entering circle ----
  const switchMode = (m) => {
    setMode(m)
    if (m === 'circle' && sel) {
      const side = Math.min(sel.w, sel.h)
      const cx = sel.x + sel.w / 2
      const cy = sel.y + sel.h / 2
      let x = clamp(cx - side / 2, 0, DISPLAY_W - side)
      let y = clamp(cy - side / 2, 0, dispH - side)
      setSel({ x, y, w: side, h: side })
    }
  }

  // ---- compute the effective drawn box (guarantees a real circle) ----
  const side = mode === 'circle' && sel ? Math.min(sel.w, sel.h) : null
  const drawW = side ?? sel?.w ?? 0
  const drawH = side ?? sel?.h ?? 0
  const drawX = side != null ? sel.x + (sel.w - side) / 2 : sel?.x ?? 0
  const drawY = side != null ? sel.y + (sel.h - side) / 2 : sel?.y ?? 0

  // ---- export the crop to a blob ----
  const buildBlob = useCallback(() => {
    if (!sel || !imgRef.current || !imgSize.w) return
    const scale = imgSize.w / DISPLAY_W
    const sx = drawX * scale
    const sy = drawY * scale
    const sw = drawW * scale
    const sh = drawH * scale
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(sw))
    canvas.height = Math.max(1, Math.round(sh))
    const ctx = canvas.getContext('2d')

    if (mode === 'circle') {
      ctx.beginPath()
      ctx.arc(sw / 2, sh / 2, sw / 2, 0, Math.PI * 2)
      ctx.closePath()
      ctx.clip()
    }
    ctx.drawImage(imgRef.current, sx, sy, sw, sh, 0, 0, sw, sh)

    canvas.toBlob((blob) => {
      if (blob) onReady({
        blob,
        mode,
        width: Math.round(sw),
        height: Math.round(sh),
      })
    }, 'image/jpeg', 0.92)
  }, [sel, mode, imgSize, drawX, drawY, drawW, drawH, onReady])

  useEffect(() => { buildBlob() }, [buildBlob])

  // ---- mask polygon: hole where the selection is ----
  const mask = sel ? {
    position: 'absolute', inset: 0, pointerEvents: 'none',
    background: 'rgba(0,0,0,0.45)',
    clipPath: `polygon(
      0 0, 100% 0, 100% 100%, 0 100%, 0 0,
      ${drawX}px ${drawY}px,
      ${drawX}px ${drawY + drawH}px,
      ${drawX + drawW}px ${drawY + drawH}px,
      ${drawX + drawW}px ${drawY}px,
      ${drawX}px ${drawY}px
    )`,
  } : {}

  const resetSel = () => {
    const s = Math.min(DISPLAY_W, dispH) * 0.5
    setSel({
      x: (DISPLAY_W - s) / 2,
      y: (dispH - s) / 2,
      w: s,
      h: s,
    })
  }

  return (
    <Stack align="center">
      <SegmentedControl
        value={mode}
        onChange={switchMode}
        data={[
          { label: 'Rectangle', value: 'rect' },
          { label: 'Circle', value: 'circle' },
        ]}
      />

      <Box
        style={{
          position: 'relative',
          width: DISPLAY_W,
          height: dispH || 1,
          userSelect: 'none',
          touchAction: 'none',
        }}
      >
        <img
          ref={imgRef}
          src={src}
          alt="crop source"
          style={{ width: '100%', height: '100%', display: 'block' }}
          draggable={false}
        />

        {sel && (
          <>
            <div style={mask} />

            <div
              onPointerDown={(e) => startDrag(e, 'move')}
              style={{
                position: 'absolute',
                left: drawX,
                top: drawY,
                width: drawW,
                height: drawH,
                border: '2px solid #fff',
                borderRadius: mode === 'circle' ? '50%' : 4,
                boxSizing: 'border-box',
                cursor: 'move',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.4)',
              }}
            >
              {mode === 'rect' &&
                ['nw', 'ne', 'sw', 'se'].map((k) => (
                  <Handle
                    key={k}
                    pos={k}
                    onPointerDown={(e) => startDrag(e, k)}
                  />
                ))}
            </div>
          </>
        )}
      </Box>

      <Group>
        <Button variant="subtle" size="xs" onClick={resetSel}>Reset</Button>
      </Group>
    </Stack>
  )
}

function Handle({ pos, onPointerDown }) {
  const size = 12
  const base = {
    position: 'absolute',
    width: size,
    height: size,
    background: '#fff',
    border: '2px solid #333',
    borderRadius: 2,
  }
  const posStyle = {
    nw: { left: -size / 2, top: -size / 2, cursor: 'nwse-resize' },
    ne: { right: -size / 2, top: -size / 2, cursor: 'nesw-resize' },
    sw: { left: -size / 2, bottom: -size / 2, cursor: 'nesw-resize' },
    se: { right: -size / 2, bottom: -size / 2, cursor: 'nwse-resize' },
  }[pos]
  return (
    <div
      onPointerDown={onPointerDown}
      style={{ ...base, ...posStyle }}
    />
  )
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v))
}