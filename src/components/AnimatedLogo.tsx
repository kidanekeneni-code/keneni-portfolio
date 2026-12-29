import React from 'react';

interface AnimatedLogoProps {
  className?: string;
}

/**
 * Keneni's K logo: one white string draws the two loops.
 * Pure inline SVG + CSS (about 2 KB) — no video or image download.
 */
export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  className = 'w-11 h-11 rounded-xl',
}) => (
  <span
    className={`relative block overflow-hidden bg-black border border-[#C0EBFF]/20 shrink-0 ${className}`}
    role="img"
    aria-label="Keneni Kidane K logo"
  >
    <svg
      viewBox="255 245 510 510"
      className="k-logo-svg absolute inset-0 w-full h-full"
      aria-hidden="true"
      focusable="false"
    >
      <style>{`
        .k-logo-line{fill:none;stroke:#fff;stroke-width:17;stroke-linecap:round;stroke-linejoin:round}
        .k-logo-svg{filter:drop-shadow(0 0 7px rgba(255,255,255,.35));animation:k-logo-cycle 4.3s ease-in-out infinite}
        .k-logo-tail{stroke-dasharray:180;stroke-dashoffset:180;animation:k-logo-tail 4.3s ease infinite}
        .k-logo-upper{stroke-dasharray:1000;stroke-dashoffset:1000;animation:k-logo-upper 4.3s ease-in-out infinite}
        .k-logo-lower{stroke-dasharray:1000;stroke-dashoffset:1000;animation:k-logo-lower 4.3s ease-in-out infinite}
        @keyframes k-logo-cycle{0%,92%{opacity:1}97%,100%{opacity:0}}
        @keyframes k-logo-tail{0%{stroke-dashoffset:180;opacity:1}7%{stroke-dashoffset:0;opacity:1}14%,100%{stroke-dashoffset:0;opacity:0}}
        @keyframes k-logo-upper{0%,7%{stroke-dashoffset:1000}38%,100%{stroke-dashoffset:0}}
        @keyframes k-logo-lower{0%,43%{stroke-dashoffset:1000}74%,100%{stroke-dashoffset:0}}
        @media (prefers-reduced-motion:reduce){
          .k-logo-svg,.k-logo-tail,.k-logo-upper,.k-logo-lower{animation:none}
          .k-logo-upper,.k-logo-lower{stroke-dashoffset:0}
          .k-logo-tail{opacity:0}
        }
      `}</style>
      <line className="k-logo-line k-logo-tail" x1="255" y1="465" x2="435" y2="465" />
      <path
        className="k-logo-line k-logo-upper"
        pathLength="1000"
        d="M 435 465 L 612 306 C 640 282 682 292 690 330 C 697 363 672 392 640 416 C 592 452 522 492 462 490 C 436 486 422 470 422 442 L 422 342 C 422 308 406 284 376 284 C 346 284 330 308 330 348 L 330 402 C 330 458 354 494 394 493 C 414 492 428 480 435 465"
      />
      <path
        className="k-logo-line k-logo-lower"
        pathLength="1000"
        d="M 435 535 L 612 694 C 640 718 682 708 690 670 C 697 637 672 608 640 584 C 592 548 522 508 462 510 C 436 514 422 530 422 558 L 422 658 C 422 692 406 716 376 716 C 346 716 330 692 330 652 L 330 598 C 330 542 354 506 394 507 C 414 508 428 520 435 535"
      />
    </svg>
  </span>
);
