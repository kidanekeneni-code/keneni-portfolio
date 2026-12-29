import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Portfolio intro (quick): Keneni's white string K draws itself once per
 * session in about 2 seconds total, so visitors never wait. Pure inline
 * SVG + CSS (no video/image download): glowing tip, Portfolio palette
 * wave glow (ocean #002B4C, ice #C0EBFF, orange #F59E71), particle burst,
 * ring pulse, name reveals letter by letter, then a quick fade out.
 * Skip button / click / Esc ends it early. Reduced-motion visitors and
 * repeat views in the same session never see it.
 *
 * Timeline: string draws 0-1.0s, name reveals 0.95-1.55s, fade starts at
 * 1.65s and the overlay is gone by ~2.0s.
 */
const SHOW_MS = 1650;
const FADE_MS = 350;

const PARTICLES = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2;
  const d = 120 + ((i * 53) % 130);
  return {
    x: Math.round(Math.cos(a) * d),
    y: Math.round(Math.sin(a) * d * 0.82),
    accent: i % 3 === 0,
    delay: (i % 5) * 0.012,
  };
});

export const IntroOverlay: React.FC<{ onReveal?: () => void }> = ({ onReveal }) => {
  const [phase, setPhase] = useState<'show' | 'leaving' | 'gone'>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'gone';
      if (sessionStorage.getItem('k-intro-seen')) return 'gone';
    } catch {
      /* storage unavailable: still show once */
    }
    return 'show';
  });
  const timers = useRef<number[]>([]);
  const goneTimer = useRef<number | undefined>(undefined);
  const revealedRef = useRef(false);

  // Start the page entrance just before the dissolve, so the fade reveals
  // content already moving instead of a page standing still underneath.
  const reveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    onReveal?.();
  }, [onReveal]);

  const finish = useCallback(() => {
    reveal();
    try {
      sessionStorage.setItem('k-intro-seen', '1');
    } catch {
      /* ignore */
    }
    setPhase((p) => (p === 'show' ? 'leaving' : p));
    window.clearTimeout(goneTimer.current);
    goneTimer.current = window.setTimeout(() => setPhase('gone'), FADE_MS);
  }, [reveal]);

  // No intro (repeat view / reduced motion): reveal the page right away.
  useEffect(() => {
    if (phase === 'gone') reveal();
  }, [phase, reveal]);

  useEffect(() => {
    if (phase !== 'show') return;
    timers.current.push(window.setTimeout(reveal, SHOW_MS - 400));
    timers.current.push(window.setTimeout(finish, SHOW_MS));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [phase, finish, reveal]);

  if (phase === 'gone') return null;

  return (
    <div
      className="k-intro"
      data-leaving={phase === 'leaving' || undefined}
      role="dialog"
      aria-label="Keneni Kidane intro"
      onClick={finish}
    >
      <style>{`
        .k-intro{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:radial-gradient(60% 50% at 50% 42%,#002B4C 0%,#071421 42%,#050505 72%);color:#fff;cursor:pointer;transition:opacity .35s ease,transform .35s ease,filter .35s ease}
        .k-intro[data-leaving]{opacity:0;transform:scale(1.04);filter:blur(8px);pointer-events:none}
        .k-intro-wave{position:absolute;inset:auto -10% -32% -10%;height:55%;border-radius:50%;background:radial-gradient(closest-side,transparent 78%,rgba(245,158,113,.50) 92%,transparent 100%);filter:blur(18px);opacity:0;animation:k-intro-wave 1.65s ease forwards}
        .k-intro-wave.two{inset:-38% -15% auto -15%;animation-delay:.06s;background:radial-gradient(closest-side,transparent 78%,rgba(192,235,255,.42) 92%,transparent 100%)}
        @keyframes k-intro-wave{0%{opacity:0;transform:scale(.92)}30%,85%{opacity:.8}100%{opacity:.45;transform:scale(1.05)}}
        .k-intro-center{position:relative;text-align:center;z-index:2;padding:0 20px}
        .k-intro-logo{width:min(46vw,300px);height:auto;overflow:visible;filter:drop-shadow(0 0 14px rgba(255,255,255,.35)) drop-shadow(0 0 42px rgba(192,235,255,.28));animation:k-intro-settle 1.65s ease forwards}
        @keyframes k-intro-settle{0%,56%{transform:scale(1)}66%{transform:scale(1.045)}80%,100%{transform:scale(1)}}
        .k-intro-line{fill:none;stroke:#F4F4F5;stroke-width:13;stroke-linecap:round;stroke-linejoin:round}
        .k-intro-tail{stroke-dasharray:180;stroke-dashoffset:180;animation:k-intro-tail 1.65s ease forwards}
        .k-intro-upper{stroke-dasharray:1000;stroke-dashoffset:1000;animation:k-intro-upper 1.65s cubic-bezier(.65,0,.25,1) forwards}
        .k-intro-lower{stroke-dasharray:1000;stroke-dashoffset:1000;animation:k-intro-lower 1.65s cubic-bezier(.65,0,.25,1) forwards}
        @keyframes k-intro-tail{0%{stroke-dashoffset:180;opacity:1}6%{stroke-dashoffset:0;opacity:1}12%,100%{stroke-dashoffset:0;opacity:0}}
        @keyframes k-intro-upper{0%,5%{stroke-dashoffset:1000}32%,100%{stroke-dashoffset:0}}
        @keyframes k-intro-lower{0%,34%{stroke-dashoffset:1000}61%,100%{stroke-dashoffset:0}}
        .k-intro-tip{fill:#F4F4F5;filter:drop-shadow(0 0 10px #fff) drop-shadow(0 0 22px rgba(245,158,113,.95))}
        .k-intro-ring{position:absolute;left:50%;top:38%;width:280px;height:280px;margin:-140px;border:1px solid rgba(192,235,255,.55);border-radius:50%;opacity:0;animation:k-intro-ring 1.65s ease forwards;pointer-events:none}
        .k-intro-ring.accent{border-color:rgba(245,158,113,.75);animation-delay:.05s}
        @keyframes k-intro-ring{0%,58%{opacity:0;transform:scale(.55)}66%{opacity:.85}92%,100%{opacity:0;transform:scale(1.45)}}
        .k-intro-p{position:absolute;left:50%;top:38%;width:5px;height:5px;border-radius:50%;background:#C0EBFF;box-shadow:0 0 10px #C0EBFF,0 0 18px rgba(245,158,113,.85);opacity:0;animation:k-intro-burst 1.65s ease-out forwards}
        .k-intro-p.accent{background:#F59E71}
        @keyframes k-intro-burst{0%,59%{opacity:0;transform:translate(0,0) scale(1)}66%{opacity:1}92%,100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}}
        .k-intro-name{margin-top:6px;font-size:clamp(30px,6vw,54px);font-weight:800;line-height:1.05}
        .k-intro-name span{display:inline-block;opacity:0;transform:translateY(18px);filter:blur(6px);animation:k-intro-letter .35s cubic-bezier(.2,.8,.2,1) forwards}
        .k-intro-name .accent{color:#F59E71}
        @keyframes k-intro-letter{to{opacity:1;transform:none;filter:none}}
        .k-intro-rule{width:0;height:2px;margin:18px auto 0;background:linear-gradient(90deg,transparent,#F59E71,#C0EBFF,transparent);animation:k-intro-rule .4s ease 1.25s forwards}
        @keyframes k-intro-rule{to{width:min(340px,70vw)}}
        .k-intro-sub{margin-top:10px;font-size:clamp(12px,2.4vw,16px);letter-spacing:.32em;text-transform:uppercase;color:rgba(192,235,255,.72);opacity:0;animation:k-intro-fade .35s ease 1.32s forwards}
        @keyframes k-intro-fade{to{opacity:1}}
        .k-intro-skip{position:absolute;right:22px;bottom:20px;background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:9px 18px;font:inherit;font-size:14px;cursor:pointer;backdrop-filter:blur(8px)}
        .k-intro-skip:hover{background:rgba(255,255,255,.14)}
      `}</style>
      <div className="k-intro-wave" aria-hidden="true" />
      <div className="k-intro-wave two" aria-hidden="true" />
      <div className="k-intro-center">
        <div className="k-intro-ring" aria-hidden="true" />
        <div className="k-intro-ring accent" aria-hidden="true" />
        {PARTICLES.map((p, i) => (
          <i
            key={i}
            className={`k-intro-p${p.accent ? ' accent' : ''}`}
            style={
              {
                '--x': `${p.x}px`,
                '--y': `${p.y}px`,
                animationDelay: `${p.delay}s`,
              } as React.CSSProperties
            }
            aria-hidden="true"
          />
        ))}
        <svg
          className="k-intro-logo"
          viewBox="255 245 510 510"
          role="img"
          aria-label="Keneni Kidane K logo"
        >
          <line className="k-intro-line k-intro-tail" x1="255" y1="465" x2="435" y2="465" />
          <path
            id="k-intro-up"
            className="k-intro-line k-intro-upper"
            pathLength="1000"
            d="M 435 465 L 612 306 C 640 282 682 292 690 330 C 697 363 672 392 640 416 C 592 452 522 492 462 490 C 436 486 422 470 422 442 L 422 342 C 422 308 406 284 376 284 C 346 284 330 308 330 348 L 330 402 C 330 458 354 494 394 493 C 414 492 428 480 435 465"
          />
          <path
            id="k-intro-lo"
            className="k-intro-line k-intro-lower"
            pathLength="1000"
            d="M 435 535 L 612 694 C 640 718 682 708 690 670 C 697 637 672 608 640 584 C 592 548 522 508 462 510 C 436 514 422 530 422 558 L 422 658 C 422 692 406 716 376 716 C 346 716 330 692 330 652 L 330 598 C 330 542 354 506 394 507 C 414 508 428 520 435 535"
          />
          <circle className="k-intro-tip" r="13" opacity="0">
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;.05;.32;.36"
              dur="1.65s"
              fill="freeze"
            />
            <animateMotion
              dur="1.65s"
              fill="freeze"
              keyPoints="0;0;1;1"
              keyTimes="0;.05;.32;1"
              calcMode="linear"
            >
              <mpath href="#k-intro-up" />
            </animateMotion>
          </circle>
          <circle className="k-intro-tip" r="13" opacity="0">
            <animate
              attributeName="opacity"
              values="0;0;1;1;0"
              keyTimes="0;.34;.36;.61;.65"
              dur="1.65s"
              fill="freeze"
            />
            <animateMotion
              dur="1.65s"
              fill="freeze"
              keyPoints="0;0;1;1"
              keyTimes="0;.34;.61;1"
              calcMode="linear"
            >
              <mpath href="#k-intro-lo" />
            </animateMotion>
          </circle>
        </svg>
        <div className="k-intro-name" aria-hidden="true">
          {'Keneni '.split('').map((c, i) => (
            <span key={`a${i}`} style={{ animationDelay: `${0.95 + i * 0.025}s` }}>
              {c === ' ' ? '\u00a0' : c}
            </span>
          ))}
          {'Kidane'.split('').map((c, i) => (
            <span key={`b${i}`} className="accent" style={{ animationDelay: `${1.13 + i * 0.025}s` }}>
              {c}
            </span>
          ))}
        </div>
        <div className="k-intro-rule" aria-hidden="true" />
        <div className="k-intro-sub">Creative Developer</div>
      </div>
      <button
        type="button"
        className="k-intro-skip"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
      >
        Skip intro
      </button>
    </div>
  );
};
