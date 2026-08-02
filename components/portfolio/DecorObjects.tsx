/**
 * Decorative objects for the About section, built as real CSS 3D geometry
 * (transform-style: preserve-3d) rather than flat drawings — each one is an
 * actual solid rotating in 3D space, so the depth is genuine rather than painted on.
 *
 * Every object renders inside a fixed 200x200 stage; scale it with the className.
 * Keyframes live in globals.css (decor-spin / decor-billboard / decor-float).
 */

type Props = { className?: string }

function Stage({ className, children }: Props & { children: React.ReactNode }) {
  // The scale from `className` sits on its own element: .decor-float animates
  // `transform`, and an animation would otherwise override a scale utility.
  return (
    <div className={className}>
      <div className="decor-float">
        <div className="decor-stage relative h-[200px] w-[200px]">
          <div className="decor-spin absolute inset-0">{children}</div>
        </div>
      </div>
    </div>
  )
}

/** Absolutely-centred face of a solid. */
function face(w: number, h: number, transform: string, background: string): React.CSSProperties {
  return {
    position: 'absolute',
    width: w,
    height: h,
    left: `calc(50% - ${w / 2}px)`,
    top: `calc(50% - ${h / 2}px)`,
    transform,
    background,
  }
}

/* ------------------------------------------------------------------ */

/** Neural network — spheres orbiting in 3D, billboarded so they stay round. */
export function NeuralNet({ className }: Props) {
  const nodes = [
    [-55, -30, 0],
    [-55, 30, 0],
    [0, -46, -28],
    [0, 0, 26],
    [0, 46, -28],
    [55, -30, 0],
    [55, 30, 0],
  ]

  return (
    <Stage className={className}>
      {nodes.map(([x, y, z], i) => (
        <div
          key={i}
          className="decor-3d absolute left-1/2 top-1/2"
          style={{ transform: `translate3d(${x - 14}px, ${y - 14}px, ${z}px)` }}
        >
          <div className="decor-billboard">
            <div
              className="h-7 w-7 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 32% 26%, #FDE9FF 0%, #E85BD6 28%, #B600A8 58%, #47095A 100%)',
                boxShadow: '0 0 18px rgba(182,0,168,0.55), inset -3px -4px 8px rgba(0,0,0,0.45)',
              }}
            />
          </div>
        </div>
      ))}
    </Stage>
  )
}

/** Microchip — flattened solid with pin rows. */
export function Microchip({ className }: Props) {
  const W = 128 // width / depth
  const H = 22 // thickness
  const top = 'linear-gradient(135deg, #8FD8FF 0%, #2E6FB7 48%, #12856F 100%)'
  const side = 'linear-gradient(180deg, #1B4E85 0%, #0A2440 100%)'
  const sideAlt = 'linear-gradient(180deg, #0E6355 0%, #05271F 100%)'

  const pins = (
    <>
      {[-42, -21, 0, 21, 42].map((o) => (
        <div
          key={o}
          className="absolute rounded-sm"
          style={{
            width: 12,
            height: 7,
            top: `calc(50% - 3.5px)`,
            left: `calc(50% + ${o}px - 6px)`,
            transform: 'translateZ(9px)',
            background: 'linear-gradient(180deg, #C9DCEA 0%, #6F8FA6 100%)',
          }}
        />
      ))}
    </>
  )

  return (
    <Stage className={className}>
      {/* top face + die */}
      <div className="decor-3d" style={face(W, W, `rotateX(90deg) translateZ(${H / 2}px)`, top)}>
        <div
          className="absolute rounded-[3px]"
          style={{
            inset: '26%',
            background: 'linear-gradient(135deg, #0B1E2E 0%, #123044 100%)',
            boxShadow: 'inset 0 0 12px rgba(79,227,200,0.45)',
          }}
        />
      </div>
      <div
        className="decor-3d"
        style={face(W, W, `rotateX(-90deg) translateZ(${H / 2}px)`, 'linear-gradient(#04121C,#04121C)')}
      />

      {/* four edges, pins on each */}
      <div className="decor-3d" style={face(W, H, `translateZ(${W / 2}px)`, side)}>
        {pins}
      </div>
      <div className="decor-3d" style={face(W, H, `rotateY(180deg) translateZ(${W / 2}px)`, side)}>
        {pins}
      </div>
      <div className="decor-3d" style={face(W, H, `rotateY(90deg) translateZ(${W / 2}px)`, sideAlt)}>
        {pins}
      </div>
      <div className="decor-3d" style={face(W, H, `rotateY(-90deg) translateZ(${W / 2}px)`, sideAlt)}>
        {pins}
      </div>
    </Stage>
  )
}

/** Database — true cylinder built from radial panels plus end caps. */
export function Database({ className }: Props) {
  const R = 52
  const H = 108
  const SEGMENTS = 18
  const step = 360 / SEGMENTS
  // Slightly wider than the exact chord so adjacent panels overlap instead of gapping.
  const panelW = Math.ceil(2 * R * Math.sin(Math.PI / SEGMENTS)) + 2

  return (
    <Stage className={className}>
      {Array.from({ length: SEGMENTS }).map((_, i) => {
        // Shade each panel by how far it faces the light (front-left).
        const angle = i * step
        const lit = (Math.cos(((angle - 35) * Math.PI) / 180) + 1) / 2
        const c1 = `hsl(295 82% ${18 + lit * 34}%)`
        const c2 = `hsl(281 76% ${10 + lit * 20}%)`
        return (
          <div
            key={i}
            style={face(
              panelW,
              H,
              `rotateY(${angle}deg) translateZ(${R}px)`,
              `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)`,
            )}
          />
        )
      })}

      {/* end caps */}
      <div
        className="rounded-full"
        style={{
          ...face(
            R * 2,
            R * 2,
            `rotateX(90deg) translateZ(${H / 2}px)`,
            'radial-gradient(circle at 36% 30%, #F0D2FF 0%, #A94BD8 45%, #5C1084 100%)',
          ),
          borderRadius: '50%',
        }}
      />
      <div
        style={{
          ...face(
            R * 2,
            R * 2,
            `rotateX(-90deg) translateZ(${H / 2}px)`,
            'radial-gradient(circle at 50% 50%, #3B0B52 0%, #240433 100%)',
          ),
          borderRadius: '50%',
        }}
      />
    </Stage>
  )
}

/** Container — solid cube with ridged faces. */
export function Container({ className }: Props) {
  const S = 112
  const half = S / 2
  const ridges =
    'repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 2px, transparent 2px, transparent 13px)'

  const faces: [string, string][] = [
    [`translateZ(${half}px)`, 'linear-gradient(160deg, #E86A1C 0%, #BE4C00 100%)'],
    [`rotateY(180deg) translateZ(${half}px)`, 'linear-gradient(160deg, #C0521A 0%, #8E3400 100%)'],
    [`rotateY(90deg) translateZ(${half}px)`, 'linear-gradient(160deg, #B600A8 0%, #4A0043 100%)'],
    [`rotateY(-90deg) translateZ(${half}px)`, 'linear-gradient(160deg, #8E2F6E 0%, #3A0F2C 100%)'],
    [`rotateX(90deg) translateZ(${half}px)`, 'linear-gradient(160deg, #FFD9A8 0%, #E86A1C 100%)'],
    [`rotateX(-90deg) translateZ(${half}px)`, 'linear-gradient(160deg, #6E2A00 0%, #351400 100%)'],
  ]

  return (
    <Stage className={className}>
      {faces.map(([transform, background], i) => (
        <div key={i} style={face(S, S, transform, background)}>
          <div className="absolute inset-0" style={{ backgroundImage: ridges }} />
        </div>
      ))}
    </Stage>
  )
}
