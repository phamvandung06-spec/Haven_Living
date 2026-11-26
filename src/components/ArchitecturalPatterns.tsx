import React, { useId } from 'react';

interface GeometricPatternOverlayProps {
  variant?: 'lattice' | 'arch' | 'compass';
  tone?: 'light' | 'dark';
  opacityClass?: string;
}

/**
 * Architectural geometric background patterns inspired by theara.vn (Dubai Hills concept).
 * Strictly decorative (aria-hidden, pointer-events-none) with subtle opacity for text legibility.
 */
export const GeometricPatternOverlay: React.FC<GeometricPatternOverlayProps> = ({
  variant = 'lattice',
  tone = 'light',
  opacityClass,
}) => {
  const uid = useId().replace(/:/g, '');
  const strokeColor = tone === 'dark' ? '#D6B56A' : '#9A7340';
  const defaultOpacity = tone === 'dark' ? 'opacity-[0.11]' : 'opacity-[0.13]';
  const finalOpacity = opacityClass || defaultOpacity;

  if (variant === 'arch') {
    const patternId = `ara-arch-${uid}`;
    return (
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${finalOpacity}`}
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={patternId}
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              {/* Interlocking luxury architectural arch & diamond filigree */}
              <path
                d="M0 120V60C0 26.86 26.86 0 60 0C93.14 0 120 26.86 120 60V120"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.85"
              />
              <path
                d="M16 120V64C16 39.7 35.7 20 60 20C84.3 20 104 39.7 104 64V120"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.55"
                strokeDasharray="3 4"
              />
              <path
                d="M60 0L120 60L60 120L0 60Z"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.5"
              />
              <circle
                cx="60"
                cy="60"
                r="6"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
        {/* Soft vignette fade at edges */}
        <div
          className={`absolute inset-0 ${
            tone === 'dark'
              ? 'bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(44,31,20,0.65)_100%)]'
              : 'bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(230,213,184,0.45)_100%)]'
          }`}
        />
      </div>
    );
  }

  if (variant === 'compass') {
    const patternId = `ara-compass-${uid}`;
    return (
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${finalOpacity}`}
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={patternId}
              width="112"
              height="112"
              patternUnits="userSpaceOnUse"
            >
              {/* Geometric blueprint diamond & cross-axis grid */}
              <path
                d="M56 0V112M0 56H112"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.45"
                strokeDasharray="4 6"
              />
              <path
                d="M56 12L100 56L56 100L12 56Z"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.75"
              />
              <rect
                x="32"
                y="32"
                width="48"
                height="48"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.55"
              />
              <circle
                cx="56"
                cy="56"
                r="14"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.65"
              />
              <circle cx="56" cy="56" r="2" fill={strokeColor} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>

        {/* Subtle oversized architectural compass rings in right corner */}
        <svg
          className="absolute -right-28 -bottom-28 w-[520px] h-[520px] opacity-80"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="200" cy="200" r="185" stroke={strokeColor} strokeWidth="0.8" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="140" stroke={strokeColor} strokeWidth="0.9" />
          <circle cx="200" cy="200" r="95" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 5" />
          <path d="M200 10V390M10 200H390" stroke={strokeColor} strokeWidth="0.7" />
          <path d="M66 66L334 334M334 66L66 334" stroke={strokeColor} strokeWidth="0.5" />
          <path d="M200 60L340 200L200 340L60 200Z" stroke={strokeColor} strokeWidth="0.9" />
        </svg>
      </div>
    );
  }

  // Default: 'lattice' (signature theara.vn interlocking diamond-and-square geometric motif)
  const patternId = `ara-lattice-${uid}`;
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${finalOpacity}`}
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 24H24V0M72 0V24H96M96 72H72V96M24 96V72H0M24 24H72V72H24Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.8"
            />
            <path
              d="M48 12L84 48L48 84L12 48Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.8"
            />
            <path
              d="M0 0L24 24M96 0L72 24M96 96L72 72M0 96L24 72"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.65"
            />
            <circle cx="48" cy="48" r="3" fill="none" stroke={strokeColor} strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};

/**
 * Architectural vector City Skyline backdrop (modern skyscrapers, landmark spire,
 * glass tower grids & horizon) subtly etched into the Footer background.
 */
export const CitySkylineBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-[210px] sm:h-[260px] lg:h-[300px] opacity-[0.19]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ara-skyline-stroke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6B56A" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#D6B56A" stopOpacity="1" />
            <stop offset="100%" stopColor="#CDB083" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="ara-skyline-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6B56A" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#2C1F14" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ara-skyline-hfade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0.15" />
            <stop offset="14%" stopColor="white" stopOpacity="1" />
            <stop offset="86%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.15" />
          </linearGradient>
          <mask id="ara-skyline-mask">
            <rect x="0" y="0" width="1440" height="320" fill="url(#ara-skyline-hfade)" />
          </mask>
        </defs>

        <g mask="url(#ara-skyline-mask)">
          {/* Distant background skyline silhouette layer (softer depth) */}
          <path
            d="M0 300 L0 232 L46 232 L46 196 L96 196 L96 224 L132 224 L132 168 L178 168 L178 212 L226 212 L226 146 L278 146 L278 198 L334 198 L334 156 L388 156 L388 214 L444 214 L444 134 L492 134 L492 188 L556 188 L556 160 L604 160 L604 205 L664 205 L664 116 L718 116 L718 176 L782 176 L782 142 L836 142 L836 194 L894 194 L894 128 L948 128 L948 182 L1012 182 L1012 152 L1068 152 L1068 206 L1128 206 L1128 138 L1182 138 L1182 192 L1242 192 L1242 162 L1296 162 L1296 210 L1358 210 L1358 184 L1404 184 L1404 226 L1440 226 L1440 300 Z"
            fill="url(#ara-skyline-fill)"
            stroke="#CDB083"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />

          {/* Primary Architectural City Skyline Vector Line-Art */}
          <g stroke="url(#ara-skyline-stroke)" strokeLinecap="round" strokeLinejoin="round">
            {/* Ground / riverfront horizon */}
            <line x1="0" y1="300" x2="1440" y2="300" strokeWidth="1.2" />
            <line x1="0" y1="310" x2="1440" y2="310" strokeWidth="0.6" strokeDasharray="12 10" />

            {/* Left cluster: Low & mid-rise modern towers */}
            <rect x="24" y="218" width="54" height="82" strokeWidth="1" />
            <line x1="38" y1="218" x2="38" y2="300" strokeWidth="0.55" />
            <line x1="52" y1="218" x2="52" y2="300" strokeWidth="0.55" />
            <line x1="66" y1="218" x2="66" y2="300" strokeWidth="0.55" />

            <rect x="86" y="162" width="66" height="138" strokeWidth="1.15" />
            <rect x="96" y="150" width="46" height="12" strokeWidth="0.9" />
            <line x1="119" y1="130" x2="119" y2="150" strokeWidth="0.9" />
            {[182, 202, 222, 242, 262, 282].map((y) => (
              <line key={`b1-${y}`} x1="94" y1={y} x2="144" y2={y} strokeWidth="0.55" />
            ))}

            {/* Slanted modern glass tower */}
            <path d="M164 300 L164 134 L228 112 L228 300 Z" strokeWidth="1.2" />
            {[178, 192, 206, 218].map((x, idx) => (
              <line key={`b2-${x}`} x1={x} y1={130 - idx * 5} x2={x} y2="300" strokeWidth="0.55" />
            ))}
            {[155, 185, 215, 245, 275].map((y) => (
              <line key={`b2h-${y}`} x1="164" y1={y} x2="228" y2={y} strokeWidth="0.45" />
            ))}

            {/* Stepped commercial block */}
            <rect x="242" y="196" width="76" height="104" strokeWidth="1.1" />
            <rect x="254" y="176" width="52" height="20" strokeWidth="0.95" />
            {[258, 272, 286, 300].map((x) => (
              <line key={`b3-${x}`} x1={x} y1="196" x2={x} y2="300" strokeWidth="0.55" />
            ))}

            {/* Tall architectural twin-fin skyscraper */}
            <rect x="332" y="96" width="64" height="204" strokeWidth="1.25" />
            <rect x="344" y="78" width="40" height="18" strokeWidth="1" />
            <line x1="364" y1="50" x2="364" y2="78" strokeWidth="1" />
            <line x1="348" y1="96" x2="348" y2="300" strokeWidth="0.6" />
            <line x1="364" y1="96" x2="364" y2="300" strokeWidth="0.7" />
            <line x1="380" y1="96" x2="380" y2="300" strokeWidth="0.6" />
            {[122, 148, 174, 200, 226, 252, 278].map((y) => (
              <line key={`b4-${y}`} x1="332" y1={y} x2="396" y2={y} strokeWidth="0.5" />
            ))}

            {/* Mid-left residential glass block */}
            <rect x="410" y="174" width="84" height="126" strokeWidth="1.1" />
            {[194, 214, 234, 254, 274].map((y) => (
              <line key={`b5-${y}`} x1="418" y1={y} x2="486" y2={y} strokeWidth="0.6" />
            ))}
            <line x1="438" y1="174" x2="438" y2="300" strokeWidth="0.55" />
            <line x1="466" y1="174" x2="466" y2="300" strokeWidth="0.55" />

            {/* Iconic cable-stayed skyline bridge / architectural arch accent */}
            <path d="M498 286 Q565 240 632 286" strokeWidth="0.95" />
            <line x1="565" y1="194" x2="565" y2="300" strokeWidth="1.15" />
            <line x1="565" y1="202" x2="512" y2="278" strokeWidth="0.55" />
            <line x1="565" y1="214" x2="532" y2="278" strokeWidth="0.55" />
            <line x1="565" y1="202" x2="618" y2="278" strokeWidth="0.55" />
            <line x1="565" y1="214" x2="598" y2="278" strokeWidth="0.55" />

            {/* Centerpiece Iconic Stepped Landmark Spire Tower (HCMC Landmark-inspired) */}
            <g>
              <rect x="650" y="138" width="96" height="162" strokeWidth="1.25" />
              <rect x="664" y="96" width="68" height="42" strokeWidth="1.2" />
              <rect x="678" y="62" width="40" height="34" strokeWidth="1.15" />
              <rect x="690" y="38" width="16" height="24" strokeWidth="1.05" />
              <line x1="698" y1="10" x2="698" y2="38" strokeWidth="1.2" />
              {/* Vertical bundled-tube skyscraper flutes */}
              {[664, 678, 690, 706, 718, 732].map((x) => (
                <line key={`lm-${x}`} x1={x} y1="138" x2={x} y2="300" strokeWidth="0.65" />
              ))}
              <line x1="678" y1="96" x2="678" y2="138" strokeWidth="0.6" />
              <line x1="698" y1="62" x2="698" y2="300" strokeWidth="0.7" />
              <line x1="718" y1="96" x2="718" y2="138" strokeWidth="0.6" />
              {[162, 188, 214, 240, 266].map((y) => (
                <line key={`lmh-${y}`} x1="650" y1={y} x2="746" y2={y} strokeWidth="0.5" />
              ))}
            </g>

            {/* Curved financial lotus-inspired tower (Bitexco-inspired silhouette) */}
            <path d="M766 300 L774 118 Q798 88 824 118 L832 300 Z" strokeWidth="1.2" />
            {/* Helipad cantilever accent */}
            <line x1="824" y1="146" x2="852" y2="146" strokeWidth="1.15" />
            <path d="M826 154 L846 146" strokeWidth="0.75" />
            {[136, 158, 180, 202, 224, 246, 268].map((y) => (
              <line key={`bt-${y}`} x1="773" y1={y} x2="826" y2={y} strokeWidth="0.5" />
            ))}
            <line x1="799" y1="104" x2="799" y2="300" strokeWidth="0.6" />

            {/* Right-center corporate high-rise */}
            <rect x="862" y="156" width="76" height="144" strokeWidth="1.15" />
            <path d="M862 156 L900 132 L938 156" strokeWidth="1.1" />
            {[878, 894, 910, 926].map((x) => (
              <line key={`r1-${x}`} x1={x} y1="156" x2={x} y2="300" strokeWidth="0.55" />
            ))}
            {[184, 212, 240, 268].map((y) => (
              <line key={`r1h-${y}`} x1="862" y1={y} x2="938" y2={y} strokeWidth="0.5" />
            ))}

            {/* Contemporary twin urban towers */}
            <rect x="954" y="114" width="54" height="186" strokeWidth="1.2" />
            <rect x="1016" y="132" width="54" height="168" strokeWidth="1.15" />
            <line x1="1008" y1="176" x2="1016" y2="176" strokeWidth="1" />
            <line x1="1008" y1="186" x2="1016" y2="186" strokeWidth="1" />
            {[140, 166, 192, 218, 244, 270].map((y) => (
              <g key={`tw-${y}`}>
                <line x1="960" y1={y} x2="1002" y2={y} strokeWidth="0.55" />
                <line x1="1022" y1={y} x2="1064" y2={y} strokeWidth="0.55" />
              </g>
            ))}

            {/* Right terraced skyscraper */}
            <rect x="1086" y="170" width="72" height="130" strokeWidth="1.1" />
            <rect x="1098" y="144" width="48" height="26" strokeWidth="1" />
            <line x1="1122" y1="118" x2="1122" y2="144" strokeWidth="0.95" />
            {[1104, 1122, 1140].map((x) => (
              <line key={`r2-${x}`} x1={x} y1="170" x2={x} y2="300" strokeWidth="0.55" />
            ))}

            {/* Tapered modern glass tower on right */}
            <path d="M1174 300 L1182 110 L1240 130 L1246 300 Z" strokeWidth="1.2" />
            {[1196, 1212, 1228].map((x, idx) => (
              <line key={`r3-${x}`} x1={x} y1={116 + idx * 5} x2={x} y2="300" strokeWidth="0.55" />
            ))}
            {[154, 182, 210, 238, 266].map((y) => (
              <line key={`r3h-${y}`} x1="1180" y1={y} x2="1242" y2={y} strokeWidth="0.45" />
            ))}

            {/* Far-right urban blocks */}
            <rect x="1262" y="182" width="68" height="118" strokeWidth="1.1" />
            {[204, 226, 248, 270].map((y) => (
              <line key={`r4-${y}`} x1="1270" y1={y} x2="1322" y2={y} strokeWidth="0.55" />
            ))}
            <rect x="1342" y="212" width="64" height="88" strokeWidth="1" />
            <line x1="1364" y1="212" x2="1364" y2="300" strokeWidth="0.55" />
            <line x1="1386" y1="212" x2="1386" y2="300" strokeWidth="0.55" />
          </g>
        </g>
      </svg>
    </div>
  );
};
