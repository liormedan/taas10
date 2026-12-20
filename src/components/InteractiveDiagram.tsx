import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { VisualDiagramId, DiagramStepInfo } from '../data/types';

const Part7ExtraDiagrams = lazy(() =>
  import('./Part7ExtraDiagrams').then((m) => ({ default: m.Part7ExtraDiagrams }))
);
const Part2Diagrams = lazy(() =>
  import('./Part2Diagrams').then((m) => ({ default: m.Part2Diagrams }))
);
const Part3Diagrams = lazy(() =>
  import('./Part3Diagrams').then((m) => ({ default: m.Part3Diagrams }))
);
const Part4Diagrams = lazy(() =>
  import('./Part4Diagrams').then((m) => ({ default: m.Part4Diagrams }))
);
const Part5Diagrams = lazy(() =>
  import('./Part5Diagrams').then((m) => ({ default: m.Part5Diagrams }))
);
const Part6Diagrams = lazy(() =>
  import('./Part6Diagrams').then((m) => ({ default: m.Part6Diagrams }))
);
const Part8Diagrams = lazy(() =>
  import('./Part8Diagrams').then((m) => ({ default: m.Part8Diagrams }))
);
const Part9Diagrams = lazy(() =>
  import('./Part9Diagrams').then((m) => ({ default: m.Part9Diagrams }))
);
const Part10Diagrams = lazy(() =>
  import('./Part10Diagrams').then((m) => ({ default: m.Part10Diagrams }))
);
const Part11Diagrams = lazy(() =>
  import('./Part11Diagrams').then((m) => ({ default: m.Part11Diagrams }))
);
const Part12Diagrams = lazy(() =>
  import('./Part12Diagrams').then((m) => ({ default: m.Part12Diagrams }))
);
const Part13Diagrams = lazy(() =>
  import('./Part13Diagrams').then((m) => ({ default: m.Part13Diagrams }))
);
const Part14Diagrams = lazy(() =>
  import('./Part14Diagrams').then((m) => ({ default: m.Part14Diagrams }))
);
const Part15Diagrams = lazy(() =>
  import('./Part15Diagrams').then((m) => ({ default: m.Part15Diagrams }))
);
const Part16Diagrams = lazy(() =>
  import('./Part16Diagrams').then((m) => ({ default: m.Part16Diagrams }))
);

interface InteractiveDiagramProps {
  diagramId: VisualDiagramId;
  steps: DiagramStepInfo[];
}

const TEN_SEFIROT = [
  { name: 'כתר', desc: 'הרצון העליון — הקרוב ביותר לאור אין סוף', r: 128, color: '#f5d078' },
  { name: 'חכמה', desc: 'אור החיים והברקה ראשונה', r: 115, color: '#efc15c' },
  { name: 'בינה', desc: 'הבנה, התבוננות והשפעה', r: 102, color: '#e4b04a' },
  { name: 'חסד', desc: 'התפשטות הטוב והנתינה', r: 89, color: '#c9a66b' },
  { name: 'גבורה', desc: 'צמצום, מידה וגבול מדויק', r: 76, color: '#a89ec9' },
  { name: 'תפארת', desc: 'איזון והרמוניה בין חסד לגבורה', r: 63, color: '#8ab4d8' },
  { name: 'נצח', desc: 'התמדה וניצחון הרוח', r: 51, color: '#70a8cc' },
  { name: 'הוד', desc: 'הכרה, ענווה והודיה', r: 39, color: '#5f94bf' },
  { name: 'יסוד', desc: 'חיבור והעברת השפע אל המלכות', r: 27, color: '#567fb0' },
  { name: 'מלכות', desc: 'הנקודה האמצעית — הרצון לקבל השלם', r: 15, color: '#f4c553' },
];

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({
  diagramId,
  steps,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [hoveredSefira, setHoveredSefira] = useState<string | null>(null);

  // Reset to Step 1 when switching Otiya
  useEffect(() => {
    setActiveStep(0);
    setIsPlaying(false);
    setHoveredSefira(null);
  }, [diagramId, steps.length]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeStep >= steps.length - 1) {
        setActiveStep(0);
      }
      setIsPlaying(true);
    }
  };

  const hoveredInfo = TEN_SEFIROT.find((s) => s.name === hoveredSefira);

  return (
    <div className="diagram-shell">
      <div className="diagram-stage">
        <svg
          viewBox="0 0 640 380"
          className="diagram-svg"
          role="img"
          aria-label={`תרשים אינטראקטיבי: ${steps[activeStep]?.label ?? ''}`}
        >
          <defs>
            {/* Radiant Ein Sof background */}
            <radialGradient id="einSofGlow" cx="50%" cy="50%" r="68%">
              <stop offset="0%" stopColor="#fff9e6" />
              <stop offset="40%" stopColor="#f8df9b" />
              <stop offset="78%" stopColor="#d9a84e" />
              <stop offset="100%" stopColor="#a67428" />
            </radialGradient>

            {/* Outer Ein Sof surround for dark-void scenes */}
            <radialGradient id="outerEinSof" cx="50%" cy="50%" r="72%">
              <stop offset="48%" stopColor="#f3d485" stopOpacity="0.96" />
              <stop offset="74%" stopColor="#d7a446" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#8b5f1e" stopOpacity="0.96" />
            </radialGradient>

            {/* Deep midnight Chalal space */}
            <radialGradient id="chalalVoid" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#141e3b" />
              <stop offset="70%" stopColor="#0b1124" />
              <stop offset="100%" stopColor="#060914" />
            </radialGradient>

            {/* Faint Reshimu glow inside Chalal */}
            <radialGradient id="reshimuMist" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f8dc93" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#e3b659" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0b1124" stopOpacity="0" />
            </radialGradient>

            {/* Kav vertical beam gradient */}
            <linearGradient id="kavBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#ffefb8" />
              <stop offset="85%" stopColor="#f5c657" />
              <stop offset="100%" stopColor="#f5c657" stopOpacity="0.88" />
            </linearGradient>

            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="9" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ==================== 1. EIN SOF ==================== */}
          {diagramId === 'ein-sof' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#einSofGlow)" />
              {/* Gentle etheric waves showing boundless uniform light */}
              {[70, 125, 180, 240, 310].map((r, idx) => (
                <circle
                  key={r}
                  cx="320"
                  cy="190"
                  r={r}
                  fill="none"
                  stroke="#fffdf2"
                  strokeOpacity={0.28 - idx * 0.04}
                  strokeWidth="1.5"
                  className="svg-pulse-slow"
                  style={{ animationDelay: `${idx * 0.4}s` }}
                />
              ))}

              {/* Subtle infinity symbol in step 2+ */}
              {activeStep >= 1 && (
                <g opacity="0.55" className="svg-fade-in">
                  <path
                    d="M 275 190 C 275 162, 312 162, 320 190 C 328 218, 365 218, 365 190 C 365 162, 328 162, 320 190 C 312 218, 275 218, 275 190 Z"
                    fill="none"
                    stroke="#7a4c0b"
                    strokeWidth="2.2"
                    strokeDasharray="5 5"
                  />
                </g>
              )}

              {/* Step 3: Subtle harmonious dots showing equality everywhere */}
              {activeStep >= 2 && (
                <g className="svg-fade-in">
                  {[
                    [150, 95],
                    [490, 95],
                    [150, 285],
                    [490, 285],
                    [320, 190],
                  ].map(([cx, cy], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="5"
                      fill="#ffffff"
                      filter="url(#softGlow)"
                    />
                  ))}
                </g>
              )}

              {showLabels && (
                <g className="diagram-labels-dark">
                  <rect
                    x="220"
                    y="24"
                    width="200"
                    height="34"
                    rx="17"
                    fill="rgba(54, 34, 8, 0.72)"
                  />
                  <text x="320" y="46" textAnchor="middle" fill="#fff7df" fontSize="15" fontWeight="700">
                    אור אין סוף פשוט
                  </text>
                  <text x="320" y="346" textAnchor="middle" fill="#3d2403" fontSize="16" fontWeight="700">
                    הכל ממולא באחדות אחת שווה — ללא ראש, ללא סוף וללא חלל
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 2. TZIMTZUM ==================== */}
          {diagramId === 'tzimtzum' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />

              {/* Expanding dark void depending on step */}
              <circle
                cx="320"
                cy="190"
                r={activeStep === 0 ? 18 : activeStep === 1 ? 88 : 132}
                fill="url(#chalalVoid)"
                stroke="#fff4cc"
                strokeWidth={activeStep === 2 ? 4 : 2.5}
                filter="url(#softGlow)"
                style={{ transition: 'r 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />

              {/* Radial contraction arrows pushing light outward in step 1 & 2 */}
              {activeStep >= 1 && (
                <g className="svg-fade-in" stroke="#fff6d6" strokeWidth="2" opacity="0.9">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const r1 = activeStep === 1 ? 36 : 75;
                    const r2 = activeStep === 1 ? 76 : 122;
                    const x1 = 320 + Math.cos(rad) * r1;
                    const y1 = 190 + Math.sin(rad) * r1;
                    const x2 = 320 + Math.cos(rad) * r2;
                    const y2 = 190 + Math.sin(rad) * r2;
                    return (
                      <line
                        key={deg}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        strokeDasharray="4 4"
                      />
                    );
                  })}
                </g>
              )}

              {/* Center point — Nekuda Emtzait */}
              <circle
                cx="320"
                cy="190"
                r="7"
                fill="#f8d477"
                filter="url(#strongGlow)"
                className="svg-pulse-slow"
              />

              {showLabels && (
                <g>
                  <rect x="20" y="18" width="130" height="30" rx="15" fill="rgba(26,18,6,0.75)" />
                  <text x="85" y="38" textAnchor="middle" fill="#fff3cf" fontSize="13" fontWeight="700">
                    אור אין סוף סובב
                  </text>

                  <rect x="242" y="210" width="156" height="28" rx="14" fill="rgba(12,18,38,0.85)" stroke="rgba(248,212,119,0.5)" />
                  <text x="320" y="229" textAnchor="middle" fill="#f8d477" fontSize="13" fontWeight="700">
                    הנקודה האמצעית (בחינה ד׳)
                  </text>

                  {activeStep >= 1 && (
                    <text x="320" y="355" textAnchor="middle" fill="#2d1a04" fontSize="14" fontWeight="700">
                      האור מסתלק מהמרכז החוצה בשווה לכל הצדדים
                    </text>
                  )}
                </g>
              )}
            </g>
          )}

          {/* ==================== 3. CHALAL & RESHIMU ==================== */}
          {diagramId === 'chalal' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />

              {/* Outer glowing boundary ring */}
              <circle
                cx="320"
                cy="190"
                r="138"
                fill="none"
                stroke="#fff7db"
                strokeWidth="5"
                filter="url(#softGlow)"
              />

              {/* Spherical Vacant Space */}
              <circle cx="320" cy="190" r="134" fill="url(#chalalVoid)" />

              {/* Step 2+: Equal surrounding light arrows */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  <circle
                    cx="320"
                    cy="190"
                    r="150"
                    fill="none"
                    stroke="#fff9e3"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    opacity="0.8"
                  />
                </g>
              )}

              {/* Step 3: Reshimu subtle stardust mist */}
              {activeStep >= 2 && (
                <g className="svg-fade-in">
                  <circle cx="320" cy="190" r="115" fill="url(#reshimuMist)" className="svg-pulse-slow" />
                  {[
                    [280, 145, 2.2],
                    [358, 152, 1.8],
                    [295, 232, 2.4],
                    [345, 224, 1.7],
                    [320, 175, 2.6],
                    [265, 195, 1.5],
                    [375, 198, 2.1],
                    [324, 245, 1.6],
                    [312, 128, 1.8],
                  ].map(([cx, cy, r], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="#fae3a4"
                      opacity="0.78"
                      filter="url(#softGlow)"
                      className="svg-pulse-slow"
                      style={{ animationDelay: `${idx * 0.28}s` }}
                    />
                  ))}
                </g>
              )}

              {showLabels && (
                <g>
                  <rect x="20" y="18" width="142" height="30" rx="15" fill="rgba(26,18,6,0.75)" />
                  <text x="91" y="38" textAnchor="middle" fill="#fff3cf" fontSize="13" fontWeight="700">
                    אור אין סוף המקיף
                  </text>

                  <text x="320" y="164" textAnchor="middle" fill="#dbe6ff" fontSize="16" fontWeight="700">
                    החלל הפנוי
                  </text>
                  <text x="320" y="186" textAnchor="middle" fill="#9fb5e3" fontSize="12">
                    מרחב עגול ושווה מכל הצדדים
                  </text>

                  {activeStep >= 2 && (
                    <g className="svg-fade-in">
                      <rect x="235" y="212" width="170" height="30" rx="15" fill="rgba(248, 212, 119, 0.16)" stroke="rgba(248, 212, 119, 0.55)" />
                      <text x="320" y="232" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                        רשימו (זיכרון עדין מהאור)
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* ==================== 4. IGULIM (10 CONCENTRIC SPHERES) ==================== */}
          {diagramId === 'igulim' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
              <circle cx="320" cy="190" r="140" fill="url(#chalalVoid)" stroke="#fff4cc" strokeWidth="3.5" />

              {TEN_SEFIROT.map((sefira, idx) => {
                const visible =
                  (activeStep === 0 && idx === 0) ||
                  (activeStep === 1 && idx < 9) ||
                  activeStep >= 2;
                if (!visible) return null;
                const isHovered = hoveredSefira === sefira.name;
                return (
                  <g key={sefira.name}>
                    <circle
                      cx="320"
                      cy="190"
                      r={sefira.r}
                      fill={idx === 9 ? 'rgba(244, 197, 83, 0.25)' : 'none'}
                      stroke={sefira.color}
                      strokeWidth={isHovered ? 3.5 : idx === 0 || idx === 9 ? 2.4 : 1.6}
                      strokeOpacity={isHovered ? 1 : 0.78}
                      className="svg-interactive-ring"
                      onMouseEnter={() => setHoveredSefira(sefira.name)}
                      onMouseLeave={() => setHoveredSefira(null)}
                    />
                  </g>
                );
              })}

              {showLabels && (
                <g pointerEvents="none">
                  <rect x="468" y="22" width="152" height="30" rx="15" fill="rgba(26,18,6,0.78)" />
                  <text x="544" y="42" textAnchor="middle" fill="#fff3cf" fontSize="13" fontWeight="700">
                    עשר ספירות דעיגולים
                  </text>

                  {/* Top label for Keter */}
                  <text x="320" y="75" textAnchor="middle" fill="#fce4a6" fontSize="12" fontWeight="700">
                    כתר (חיצוני)
                  </text>

                  {activeStep >= 1 && (
                    <text x="320" y="128" textAnchor="middle" fill="#b7d3f2" fontSize="11" fontWeight="600">
                      חכמה • בינה • חסד • גבורה • תפארת...
                    </text>
                  )}

                  {activeStep >= 2 && (
                    <text x="320" y="194" textAnchor="middle" fill="#fff3cf" fontSize="11" fontWeight="700">
                      מלכות
                    </text>
                  )}

                  <text x="320" y="362" textAnchor="middle" fill="#2d1a04" fontSize="13" fontWeight="700">
                    העבר עכבר על הטבעות כדי לזהות כל אחת מעשר הספירות
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 5. KAV (DESCENDING BEAM OF LIGHT) ==================== */}
          {diagramId === 'kav' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
              <circle cx="320" cy="190" r="138" fill="url(#chalalVoid)" stroke="#fff4cc" strokeWidth="3.5" />

              {/* Subtle Igulim rings inside */}
              {TEN_SEFIROT.filter((_, i) => i % 2 === 0 || i === 9).map((sefira) => (
                <circle
                  key={sefira.name}
                  cx="320"
                  cy="190"
                  r={sefira.r}
                  fill="none"
                  stroke={sefira.color}
                  strokeWidth="1.2"
                  strokeOpacity={activeStep >= 1 ? 0.42 : 0.2}
                />
              ))}

              {/* Top connection glow touching Ein Sof */}
              <circle
                cx="320"
                cy="52"
                r="14"
                fill="#ffffff"
                opacity="0.72"
                filter="url(#strongGlow)"
              />

              {/* The Kav beam itself — length grows by step, NEVER touches bottom (y=328) */}
              <line
                x1="320"
                y1="0"
                x2="320"
                y2={activeStep === 0 ? 92 : activeStep === 1 ? 215 : 292}
                stroke="url(#kavBeam)"
                strokeWidth="7"
                strokeLinecap="round"
                filter="url(#softGlow)"
                style={{ transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
              <line
                x1="320"
                y1="0"
                x2="320"
                y2={activeStep === 0 ? 92 : activeStep === 1 ? 215 : 292}
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{ transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />

              {/* Highlight gap at bottom in Step 3 */}
              {activeStep >= 2 && (
                <g className="svg-fade-in">
                  <circle cx="320" cy="292" r="5" fill="#fff7d6" filter="url(#softGlow)" />
                  <line
                    x1="320"
                    y1="298"
                    x2="320"
                    y2="324"
                    stroke="#ff9e8a"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                </g>
              )}

              {showLabels && (
                <g>
                  <rect x="348" y="20" width="166" height="28" rx="14" fill="rgba(26,18,6,0.82)" />
                  <text x="431" y="39" textAnchor="middle" fill="#fff4d2" fontSize="12" fontWeight="700">
                    ראש הקו נוגע באין סוף
                  </text>

                  <rect x="348" y="168" width="112" height="28" rx="14" fill="rgba(11,17,36,0.86)" stroke="rgba(248,212,119,0.55)" />
                  <text x="404" y="187" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                    אור הקו (יושר)
                  </text>

                  {activeStep >= 2 && (
                    <g className="svg-fade-in">
                      <rect x="344" y="284" width="194" height="30" rx="15" fill="rgba(11,17,36,0.9)" stroke="rgba(255,158,138,0.65)" />
                      <text x="441" y="303" textAnchor="middle" fill="#ffc4b8" fontSize="12" fontWeight="700">
                        סוף הקו אינו נוגע באין סוף למטה
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>
          )}

          {/* ==================== 6. IGULIM VS YOSHER ==================== */}
          {diagramId === 'igulim-vs-yosher' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Divider */}
              <line
                x1="320"
                y1="52"
                x2="320"
                y2="328"
                stroke="rgba(244, 197, 83, 0.25)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />

              {/* RIGHT HALF: IGULIM (Concentric Circles — Equal) */}
              <g opacity={activeStep === 1 ? 0.32 : 1} style={{ transition: 'opacity 0.5s ease' }}>
                {[104, 86, 68, 50, 32, 16].map((r, i) => (
                  <circle
                    key={r}
                    cx="475"
                    cy="192"
                    r={r}
                    fill={i === 5 ? 'rgba(244, 197, 83, 0.28)' : 'none'}
                    stroke={i % 2 === 0 ? '#f5d078' : '#7cb8e8'}
                    strokeWidth={i === 0 || i === 5 ? 2.4 : 1.5}
                    strokeOpacity="0.82"
                  />
                ))}
                {showLabels && (
                  <g>
                    <rect x="396" y="24" width="158" height="30" rx="15" fill="rgba(244, 197, 83, 0.16)" stroke="rgba(244, 197, 83, 0.45)" />
                    <text x="475" y="44" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                      עיגולים — שוויון מכל צד
                    </text>
                    <text x="475" y="330" textAnchor="middle" fill="#9fb5e3" fontSize="12">
                      אין מעלה ואין מטה — חוקיות שווה
                    </text>
                  </g>
                )}
              </g>

              {/* LEFT HALF: YOSHER (Vertical Ladder — Hierarchy) */}
              <g opacity={activeStep === 0 ? 0.22 : 1} style={{ transition: 'opacity 0.5s ease' }}>
                {/* Central vertical axis */}
                <line
                  x1="165"
                  y1="74"
                  x2="165"
                  y2="302"
                  stroke="url(#kavBeam)"
                  strokeWidth="4"
                  filter="url(#softGlow)"
                />
                {[
                  { y: 84, label: 'כתר', color: '#fff2be', r: 12 },
                  { y: 122, label: 'חכמה ובינה', color: '#f4c553', r: 11 },
                  { y: 170, label: 'חסד • גבורה • תפארת', color: '#9ac5eb', r: 10 },
                  { y: 222, label: 'נצח • הוד • יסוד', color: '#70a4d4', r: 9 },
                  { y: 274, label: 'מלכות', color: '#e3a548', r: 10 },
                ].map((tier) => (
                  <g key={tier.label}>
                    <circle
                      cx="165"
                      cy={tier.y}
                      r={tier.r}
                      fill={tier.color}
                      filter="url(#softGlow)"
                    />
                    {showLabels && (
                      <text x="136" y={tier.y + 4} textAnchor="end" fill="#e6eefc" fontSize="11.5" fontWeight="600">
                        {tier.label}
                      </text>
                    )}
                  </g>
                ))}

                {showLabels && (
                  <g>
                    <rect x="86" y="24" width="158" height="30" rx="15" fill="rgba(111, 178, 247, 0.16)" stroke="rgba(111, 178, 247, 0.45)" />
                    <text x="165" y="44" textAnchor="middle" fill="#b7d9fc" fontSize="13" fontWeight="700">
                      יושר — סולם של מדרגות
                    </text>
                    <text x="165" y="330" textAnchor="middle" fill="#9fb5e3" fontSize="12">
                      מעלה ומטה לפי השוואת צורה
                    </text>
                  </g>
                )}
              </g>

              {/* Step 3: Bridge harmony arrow */}
              {activeStep >= 2 && showLabels && (
                <g className="svg-fade-in">
                  <rect x="225" y="346" width="190" height="26" rx="13" fill="rgba(244, 197, 83, 0.18)" stroke="rgba(244, 197, 83, 0.5)" />
                  <text x="320" y="363" textAnchor="middle" fill="#fae2a2" fontSize="12" fontWeight="700">
                    שתי הבחינות פועלות יחד בכל עולם
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 7. ROSH, TOCH, SOF ==================== */}
          {diagramId === 'rosh-toch-sof' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Central descending light stream */}
              <line
                x1="320"
                y1="26"
                x2="320"
                y2={activeStep === 0 ? 120 : activeStep === 1 ? 245 : 332}
                stroke="url(#kavBeam)"
                strokeWidth="6"
                filter="url(#softGlow)"
                style={{ transition: 'all 0.8s ease' }}
              />

              {/* 1. ROSH (Top chamber) */}
              <g>
                <rect
                  x="220"
                  y="44"
                  width="200"
                  height="74"
                  rx="24"
                  fill="rgba(255, 242, 190, 0.16)"
                  stroke="#fae09b"
                  strokeWidth={activeStep === 0 ? 3 : 2}
                  filter="url(#softGlow)"
                />
                {showLabels && (
                  <g>
                    <text x="320" y="75" textAnchor="middle" fill="#fff6d6" fontSize="16" fontWeight="800">
                      ראש (חישוב וכוונה)
                    </text>
                    <text x="320" y="99" textAnchor="middle" fill="#f3d485" fontSize="12">
                      כתר • חכמה • בינה
                    </text>
                  </g>
                )}
              </g>

              {/* 2. TOCH (Middle chamber) */}
              <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.6s ease' }}>
                <rect
                  x="195"
                  y="142"
                  width="250"
                  height="98"
                  rx="24"
                  fill="rgba(111, 178, 247, 0.16)"
                  stroke="#7cb8e8"
                  strokeWidth={activeStep === 1 ? 3 : 2}
                />
                {showLabels && (
                  <g>
                    <text x="320" y="182" textAnchor="middle" fill="#e6f2ff" fontSize="16" fontWeight="800">
                      תוך (קבלה והתלבשות האור)
                    </text>
                    <text x="320" y="208" textAnchor="middle" fill="#a8cdf2" fontSize="12">
                      התפשטות השפע בכלים המתוקנים
                    </text>
                  </g>
                )}
              </g>

              {/* 3. SOF (Bottom boundary chamber) */}
              <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.6s ease' }}>
                <rect
                  x="225"
                  y="264"
                  width="190"
                  height="74"
                  rx="20"
                  fill="rgba(251, 146, 60, 0.13)"
                  stroke="#f59e6b"
                  strokeWidth={activeStep === 2 ? 3 : 2}
                  strokeDasharray="6 4"
                />
                {showLabels && (
                  <g>
                    <text x="320" y="296" textAnchor="middle" fill="#ffd9c2" fontSize="16" fontWeight="800">
                      סוף (גבול ושמירה)
                    </text>
                    <text x="320" y="319" textAnchor="middle" fill="#f5b895" fontSize="12">
                      עצירת האור מעבר למידה
                    </text>
                  </g>
                )}
              </g>
            </g>
          )}

          {/* ==================== 8. OR MAKIF & OR PNIMI ==================== */}
          {diagramId === 'or-makif-pnimi' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Outer Or Makif radiant rings (Step 2+) */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  {[162, 144, 128].map((r, i) => (
                    <circle
                      key={r}
                      cx="320"
                      cy="190"
                      r={r}
                      fill="none"
                      stroke="#fae09b"
                      strokeWidth={2.5 - i * 0.5}
                      strokeOpacity={0.65 - i * 0.12}
                      strokeDasharray={i === 1 ? '8 6' : undefined}
                      className="svg-pulse-slow"
                      style={{ animationDelay: `${i * 0.45}s` }}
                    />
                  ))}
                </g>
              )}

              {/* Step 3: Soft inward arrows from Or Makif refining the Kli */}
              {activeStep >= 2 && (
                <g className="svg-fade-in" stroke="#ffebb3" strokeWidth="2" opacity="0.85">
                  {[0, 60, 120, 180, 240, 300].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const x1 = 320 + Math.cos(rad) * 140;
                    const y1 = 190 + Math.sin(rad) * 140;
                    const x2 = 320 + Math.cos(rad) * 102;
                    const y2 = 190 + Math.sin(rad) * 102;
                    return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray="4 3" />;
                  })}
                </g>
              )}

              {/* The Kli (Crystalline Vessel) */}
              <circle
                cx="320"
                cy="190"
                r={activeStep >= 2 ? 92 : 84}
                fill="rgba(244, 197, 83, 0.24)"
                stroke="#ffffff"
                strokeWidth="3"
                filter="url(#softGlow)"
                style={{ transition: 'r 0.8s ease' }}
              />

              {/* Warm Or Pnimi core inside the vessel */}
              <circle
                cx="320"
                cy="190"
                r={activeStep >= 2 ? 68 : 58}
                fill="url(#einSofGlow)"
                opacity="0.88"
                filter="url(#softGlow)"
                style={{ transition: 'r 0.8s ease' }}
              />

              {showLabels && (
                <g>
                  <text x="320" y="185" textAnchor="middle" fill="#2d1a04" fontSize="16" fontWeight="800">
                    אור פנימי
                  </text>
                  <text x="320" y="205" textAnchor="middle" fill="#4a2c06" fontSize="12" fontWeight="700">
                    מאיר בתוך הכלי
                  </text>

                  {activeStep >= 1 && (
                    <g className="svg-fade-in">
                      <rect x="448" y="34" width="166" height="32" rx="16" fill="rgba(244, 197, 83, 0.18)" stroke="rgba(244, 197, 83, 0.55)" />
                      <text x="531" y="55" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                        אור מקיף (סובב מבחוץ)
                      </text>
                    </g>
                  )}

                  {activeStep >= 2 && (
                    <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                      האור המקיף מזכך ומרחיב את הכלי לקליטת עוד אור פנימי
                    </text>
                  )}
                </g>
              )}
            </g>
          )}

          {/* ==================== 9. KAV IN IGULIM ==================== */}
          {diagramId === 'kav-in-igulim' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
              <circle cx="320" cy="190" r="138" fill="url(#chalalVoid)" stroke="#fff4cc" strokeWidth="3.5" />

              {/* Concentric circles lighting up progressively */}
              {[124, 102, 80, 58, 36, 16].map((r) => (
                <circle
                  key={r}
                  cx="320"
                  cy="190"
                  r={r}
                  fill="none"
                  stroke={activeStep >= 2 ? '#fae09b' : '#7ea8d8'}
                  strokeWidth={activeStep >= 2 ? 2.1 : 1.3}
                  strokeOpacity={activeStep >= 2 ? 0.85 : 0.45}
                  style={{ transition: 'all 0.6s ease' }}
                />
              ))}

              {/* Descending Kav */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  <line
                    x1="320"
                    y1="0"
                    x2="320"
                    y2="294"
                    stroke="url(#kavBeam)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    filter="url(#softGlow)"
                  />
                  {/* Sparks at each intersection point */}
                  {[66, 88, 110, 132, 154, 174].map((y, idx) => (
                    <circle
                      key={y}
                      cx="320"
                      cy={y}
                      r={activeStep >= 2 ? 5.5 : 4}
                      fill="#ffffff"
                      filter="url(#strongGlow)"
                      className="svg-pulse-slow"
                      style={{ animationDelay: `${idx * 0.2}s` }}
                    />
                  ))}
                </g>
              )}

              {showLabels && (
                <g>
                  <rect x="20" y="18" width="144" height="30" rx="15" fill="rgba(26,18,6,0.8)" />
                  <text x="92" y="38" textAnchor="middle" fill="#fff3cf" fontSize="13" fontWeight="700">
                    אור אין סוף (המקור)
                  </text>
                  {activeStep >= 1 && (
                    <g>
                      <rect x="348" y="106" width="186" height="30" rx="15" fill="rgba(11,17,36,0.88)" stroke="rgba(248,212,119,0.55)" />
                      <text x="441" y="126" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                        הקו מדליק ניצוץ בכל עיגול
                      </text>
                    </g>
                  )}
                  <text x="320" y="362" textAnchor="middle" fill="#2d1a04" fontSize="13" fontWeight="700">
                    כל עיגול מקבל חיות מדודה דרך חיבורו אל הקו
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 10. DUAL GOVERNANCE ==================== */}
          {diagramId === 'dual-governance' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Outer protective Circles (Igulim) */}
              {[142, 116, 90].map((r, i) => (
                <circle
                  key={r}
                  cx="320"
                  cy="190"
                  r={r}
                  fill="none"
                  stroke="#fae09b"
                  strokeWidth={2.2 - i * 0.3}
                  strokeOpacity={activeStep === 1 ? 0.25 : 0.72}
                  strokeDasharray={i === 1 ? '6 5' : undefined}
                  style={{ transition: 'stroke-opacity 0.6s ease' }}
                />
              ))}

              {/* Central Axis of Growth (Yosher) */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  <line
                    x1="320"
                    y1="56"
                    x2="320"
                    y2="324"
                    stroke="url(#kavBeam)"
                    strokeWidth="5"
                    filter="url(#softGlow)"
                  />
                  {[92, 140, 190, 240, 288].map((y, idx) => (
                    <rect
                      key={y}
                      x="266"
                      y={y - 13}
                      width="108"
                      height="26"
                      rx="13"
                      fill="rgba(20, 32, 62, 0.9)"
                      stroke={activeStep >= 2 ? '#fae09b' : '#7cb8e8'}
                      strokeWidth="1.8"
                      style={{ transition: 'stroke 0.5s ease', transitionDelay: `${idx * 0.06}s` }}
                    />
                  ))}
                </g>
              )}

              {showLabels && (
                <g>
                  <rect x="448" y="26" width="168" height="30" rx="15" fill="rgba(244, 197, 83, 0.16)" stroke="rgba(244, 197, 83, 0.5)" />
                  <text x="532" y="46" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                    עיגולים: אחדות וביטחון
                  </text>

                  {activeStep >= 1 && (
                    <g>
                      <rect x="24" y="26" width="168" height="30" rx="15" fill="rgba(111, 178, 247, 0.16)" stroke="rgba(111, 178, 247, 0.5)" />
                      <text x="108" y="46" textAnchor="middle" fill="#b7d9fc" fontSize="12.5" fontWeight="700">
                        יושר: בחירה וצמיחה
                      </text>
                      <text x="320" y="96" textAnchor="middle" fill="#fff3cf" fontSize="11.5" fontWeight="700">מדרגה ה׳</text>
                      <text x="320" y="144" textAnchor="middle" fill="#e6eefc" fontSize="11.5" fontWeight="600">מדרגה ד׳</text>
                      <text x="320" y="194" textAnchor="middle" fill="#e6eefc" fontSize="11.5" fontWeight="600">מדרגה ג׳</text>
                      <text x="320" y="244" textAnchor="middle" fill="#e6eefc" fontSize="11.5" fontWeight="600">מדרגה ב׳</text>
                      <text x="320" y="292" textAnchor="middle" fill="#e6eefc" fontSize="11.5" fontWeight="600">מדרגה א׳</text>
                    </g>
                  )}

                  {activeStep >= 2 && (
                    <text x="320" y="360" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                      אחדות מקיפה + התפתחות מדורגת = הנהגה שלמה
                    </text>
                  )}
                </g>
              )}
            </g>
          )}

          {/* ==================== 11. ADAM KADMON ==================== */}
          {diagramId === 'adam-kadmon' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
              <circle cx="320" cy="190" r="144" fill="url(#chalalVoid)" stroke="#fff4cc" strokeWidth="3.5" />

              {/* Geometric Tree / Blueprint of 10 Sefirot inside AK */}
              <g opacity={activeStep >= 1 ? 1 : 0.45} style={{ transition: 'opacity 0.6s ease' }}>
                {/* Connecting sacred geometry lines */}
                <g stroke="rgba(244, 197, 83, 0.48)" strokeWidth="1.6">
                  <line x1="320" y1="74" x2="262" y2="112" />
                  <line x1="320" y1="74" x2="378" y2="112" />
                  <line x1="262" y1="112" x2="378" y2="112" />
                  <line x1="262" y1="112" x2="262" y2="176" />
                  <line x1="378" y1="112" x2="378" y2="176" />
                  <line x1="262" y1="176" x2="320" y2="200" />
                  <line x1="378" y1="176" x2="320" y2="200" />
                  <line x1="320" y1="74" x2="320" y2="304" />
                  <line x1="320" y1="200" x2="270" y2="244" />
                  <line x1="320" y1="200" x2="370" y2="244" />
                  <line x1="270" y1="244" x2="320" y2="272" />
                  <line x1="370" y1="244" x2="320" y2="272" />
                </g>

                {/* 10 Sefirot nodes */}
                {[
                  { x: 320, y: 74, name: 'כתר' },
                  { x: 378, y: 112, name: 'חכמה' },
                  { x: 262, y: 112, name: 'בינה' },
                  { x: 378, y: 176, name: 'חסד' },
                  { x: 262, y: 176, name: 'גבורה' },
                  { x: 320, y: 200, name: 'תפארת' },
                  { x: 370, y: 244, name: 'נצח' },
                  { x: 270, y: 244, name: 'הוד' },
                  { x: 320, y: 272, name: 'יסוד' },
                  { x: 320, y: 306, name: 'מלכות' },
                ].map((node) => (
                  <g key={node.name}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="9"
                      fill="#fae09b"
                      filter="url(#softGlow)"
                    />
                    {showLabels && (
                      <text
                        x={node.x > 320 ? node.x + 15 : node.x < 320 ? node.x - 15 : node.x + 16}
                        y={node.y + 4}
                        textAnchor={node.x > 320 ? 'start' : node.x < 320 ? 'end' : 'start'}
                        fill="#e6eefc"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {node.name}
                      </text>
                    )}
                  </g>
                ))}
              </g>

              {showLabels && (
                <g>
                  <rect x="20" y="18" width="166" height="30" rx="15" fill="rgba(26,18,6,0.82)" />
                  <text x="103" y="38" textAnchor="middle" fill="#fff3cf" fontSize="13" fontWeight="700">
                    אדם קדמון (תוכנית האב)
                  </text>
                  {activeStep >= 2 && (
                    <text x="320" y="362" textAnchor="middle" fill="#2d1a04" fontSize="13" fontWeight="700">
                      מבנה האור הראשון שכולל בשורשו את כל עולמות אבי״ע
                    </text>
                  )}
                </g>
              )}
            </g>
          )}

          {/* ==================== 12. FIVE WORLDS ==================== */}
          {diagramId === 'five-worlds' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {[
                { name: 'עולם אדם קדמון (א״ק)', sub: 'הקרוב ביותר לאין סוף — אור בהיר מאוד', y: 28, bg: 'rgba(255, 243, 196, 0.28)', border: '#fff2be', text: '#fff8de', minStep: 0 },
                { name: 'עולם האצילות', sub: 'אחדות מלאה — הכל מרגיש את הבורא', y: 94, bg: 'rgba(244, 197, 83, 0.22)', border: '#f4c553', text: '#fae09b', minStep: 0 },
                { name: 'עולם הבריאה', sub: 'תחילת סינון האור והרגשת קיום עצמאי', y: 160, bg: 'rgba(111, 178, 247, 0.20)', border: '#6fb2f7', text: '#cde5ff', minStep: 1 },
                { name: 'עולם היצירה', sub: 'התרככות נוספת — עיצוב התכונות והרגשות', y: 226, bg: 'rgba(129, 140, 248, 0.18)', border: '#818cf8', text: '#d6daff', minStep: 1 },
                { name: 'עולם העשייה', sub: 'הסתרה מרבית — מרחב הבחירה החופשית של האדם', y: 292, bg: 'rgba(71, 85, 105, 0.28)', border: '#94a3b8', text: '#e2e8f0', minStep: 2 },
              ].map((world) => (
                <g
                  key={world.name}
                  opacity={activeStep >= world.minStep ? 1 : 0.2}
                  style={{ transition: 'opacity 0.6s ease' }}
                >
                  <rect
                    x="80"
                    y={world.y}
                    width="480"
                    height="54"
                    rx="14"
                    fill={world.bg}
                    stroke={world.border}
                    strokeWidth="1.8"
                  />
                  {showLabels && (
                    <g>
                      <text x="320" y={world.y + 24} textAnchor="middle" fill={world.text} fontSize="14.5" fontWeight="800">
                        {world.name}
                      </text>
                      <text x="320" y={world.y + 43} textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                        {world.sub}
                      </text>
                    </g>
                  )}
                </g>
              ))}

              {/* Downward light attenuation arrow on left */}
              <line x1="46" y1="42" x2="46" y2="334" stroke="url(#kavBeam)" strokeWidth="3.5" />
              <polygon points="46,342 39,328 53,328" fill="#94a3b8" />
            </g>
          )}

          {/* ==================== 13. SOUL ASCENT ==================== */}
          {diagramId === 'soul-ascent' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Top Ein Sof radiant horizon */}
              <rect x="0" y="0" width="640" height="62" fill="url(#einSofGlow)" opacity="0.92" />

              {/* 5 ascending glowing steps */}
              {[
                { label: 'עשייה', x: 110, y: 312, stepReq: 0 },
                { label: 'יצירה', x: 205, y: 262, stepReq: 1 },
                { label: 'בריאה', x: 300, y: 212, stepReq: 1 },
                { label: 'אצילות', x: 395, y: 162, stepReq: 1 },
                { label: 'אדם קדמון', x: 490, y: 112, stepReq: 2 },
              ].map((rung) => {
                const lit = activeStep >= rung.stepReq;
                return (
                  <g key={rung.label} opacity={lit ? 1 : 0.28} style={{ transition: 'opacity 0.6s ease' }}>
                    <rect
                      x={rung.x - 42}
                      y={rung.y}
                      width="84"
                      height="26"
                      rx="13"
                      fill={lit ? 'rgba(244, 197, 83, 0.24)' : 'rgba(148, 163, 184, 0.14)'}
                      stroke={lit ? '#fae09b' : '#64748b'}
                      strokeWidth="1.8"
                    />
                    {showLabels && (
                      <text x={rung.x} y={rung.y + 17} textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="700">
                        {rung.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Ascending glowing path */}
              <path
                d={
                  activeStep === 0
                    ? 'M 110 310 L 130 298'
                    : activeStep === 1
                    ? 'M 110 310 L 205 260 L 300 210 L 395 160'
                    : 'M 110 310 L 205 260 L 300 210 L 395 160 L 490 110 L 548 54'
                }
                fill="none"
                stroke="#fae09b"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="6 4"
                filter="url(#softGlow)"
              />

              {/* Bottom spark in Asiyah */}
              <circle
                cx="110"
                cy="310"
                r="8"
                fill="#fff4c4"
                filter="url(#strongGlow)"
                className="svg-pulse-slow"
              />

              {/* Top connection star in Step 3 */}
              {activeStep >= 2 && (
                <circle
                  cx="548"
                  cy="48"
                  r="11"
                  fill="#ffffff"
                  filter="url(#strongGlow)"
                  className="svg-pulse-slow"
                />
              )}

              {showLabels && (
                <g>
                  <text x="320" y="38" textAnchor="middle" fill="#4a2c06" fontSize="16" fontWeight="800">
                    אור אין סוף — תכלית העלייה והדבקות
                  </text>
                  <text x="320" y="362" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="600">
                    הירידה בנתה את הסולם — העלייה מתוך בחירה חופשית משלימה את הבריאה
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 14. SEVEN KINGS (PART 7 CH 1 OT 1) ==================== */}
          {diagramId === 'seven-kings' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Isolated vertical dashed line — no 3-column support */}
              <line
                x1="320"
                y1="52"
                x2="320"
                y2="326"
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />

              {[
                { name: 'חסד (מלך א׳)', y: 66 },
                { name: 'גבורה (מלך ב׳)', y: 108 },
                { name: 'תפארת (מלך ג׳)', y: 150 },
                { name: 'נצח (מלך ד׳)', y: 192 },
                { name: 'הוד (מלך ה׳)', y: 234 },
                { name: 'יסוד (מלך ו׳)', y: 276 },
                { name: 'מלכות (מלך ז׳)', y: 318 },
              ].map((king, idx) => (
                <g key={king.name}>
                  <circle
                    cx="320"
                    cy={king.y}
                    r="15"
                    fill="rgba(111, 178, 247, 0.14)"
                    stroke={activeStep >= 2 ? '#f59e6b' : '#8ab4d8'}
                    strokeWidth="2"
                    className={activeStep >= 2 ? 'svg-pulse-slow' : ''}
                    style={{ animationDelay: `${idx * 0.18}s` }}
                  />
                  {showLabels && (
                    <text x="320" y={king.y + 4} textAnchor="middle" fill="#e6eefc" fontSize="10.5" fontWeight="700">
                      {idx + 1}
                    </text>
                  )}
                  {showLabels && (
                    <text x="220" y={king.y + 4} textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="600">
                      {king.name}
                    </text>
                  )}
                  {activeStep >= 1 && showLabels && (
                    <text x="435" y={king.y + 4} textAnchor="middle" fill="#94a3b8" fontSize="11">
                      {activeStep >= 2 ? '״אנא אמלוך״ (לבדי)' : 'נקודה בודדת'}
                    </text>
                  )}
                </g>
              ))}

              {showLabels && (
                <g>
                  <rect x="195" y="14" width="250" height="28" rx="14" fill="rgba(111, 178, 247, 0.16)" stroke="rgba(111, 178, 247, 0.45)" />
                  <text x="320" y="32" textAnchor="middle" fill="#cde5ff" fontSize="12.5" fontWeight="700">
                    שבעת המלכים — נקודה תחת נקודה ללא חיבור
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 15. GADLUT LIGHT (PART 7 CH 1 OT 2) ==================== */}
          {diagramId === 'gadlut-light' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Blazing Upper Rosh (Abba & Ima) */}
              <rect x="150" y="20" width="340" height="62" rx="18" fill="url(#einSofGlow)" opacity="0.92" filter="url(#softGlow)" />
              {showLabels && (
                <g>
                  <text x="320" y="48" textAnchor="middle" fill="#3a2104" fontSize="15" fontWeight="800">
                    ראשי עולם הנקודים (אבא ואמא)
                  </text>
                  <text x="320" y="68" textAnchor="middle" fill="#5c3608" fontSize="11.5" fontWeight="700">
                    אור הגדלות העצום מתגלה בשלום
                  </text>
                </g>
              )}

              {/* Massive torrent of light pouring down */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  <polygon
                    points="265,84 375,84 352,220 288,220"
                    fill="url(#kavBeam)"
                    opacity="0.72"
                    filter="url(#softGlow)"
                  />
                </g>
              )}

              {/* Fragile 7 vessels below trembling under load */}
              {[220, 260, 300, 340, 380, 420].map((x, idx) => (
                <g key={x}>
                  <circle
                    cx={x}
                    cy="274"
                    r="18"
                    fill={activeStep >= 2 ? 'rgba(251, 146, 60, 0.25)' : 'rgba(111, 178, 247, 0.14)'}
                    stroke={activeStep >= 2 ? '#ff9e8a' : '#8ab4d8'}
                    strokeWidth={activeStep >= 2 ? 2.6 : 1.8}
                    className={activeStep >= 2 ? 'svg-pulse-slow' : ''}
                    style={{ animationDelay: `${idx * 0.12}s` }}
                  />
                </g>
              ))}

              {showLabels && (
                <g>
                  {activeStep >= 1 && (
                    <rect x="215" y="136" width="210" height="28" rx="14" fill="rgba(11, 17, 36, 0.85)" stroke="rgba(244, 197, 83, 0.6)" />
                  )}
                  {activeStep >= 1 && (
                    <text x="320" y="155" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                      מפל אור הגדלות (ע״ב-ס״ג)
                    </text>
                  )}

                  <text x="320" y="330" textAnchor="middle" fill={activeStep >= 2 ? '#ffc4b8' : '#cbd5e1'} fontSize="13.5" fontWeight="700">
                    {activeStep >= 2
                      ? 'עומס יתר על המסך: הכלים הדקים אינם עומדים בריבוי האור'
                      : 'שבעת הכלים הנפרדים ממתינים לאור'}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 16. SHVIRAT HAKELIM (PART 7 CH 1 OT 3) ==================== */}
          {diagramId === 'shvirat-hakelim' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Central intense flash */}
              <circle
                cx="320"
                cy="185"
                r={activeStep === 0 ? 52 : activeStep === 1 ? 82 : 34}
                fill="url(#einSofGlow)"
                opacity={activeStep === 2 ? 0.35 : 0.88}
                filter="url(#strongGlow)"
                style={{ transition: 'all 0.7s ease' }}
              />

              {/* Vessel intact in step 0, fracturing in step 1 & 2 */}
              {activeStep === 0 ? (
                <circle cx="320" cy="185" r="76" fill="none" stroke="#9ac5eb" strokeWidth="3" />
              ) : (
                <g className="svg-fade-in">
                  {[
                    { d: 'M 255 135 L 285 115 L 295 148 Z', dx: activeStep === 2 ? -34 : -10, dy: activeStep === 2 ? -24 : -6 },
                    { d: 'M 345 115 L 385 135 L 352 152 Z', dx: activeStep === 2 ? 36 : 10, dy: activeStep === 2 ? -22 : -6 },
                    { d: 'M 240 190 L 270 175 L 268 218 Z', dx: activeStep === 2 ? -44 : -12, dy: activeStep === 2 ? 12 : 4 },
                    { d: 'M 372 175 L 402 192 L 374 220 Z', dx: activeStep === 2 ? 44 : 12, dy: activeStep === 2 ? 14 : 4 },
                    { d: 'M 275 240 L 315 256 L 295 224 Z', dx: activeStep === 2 ? -24 : -6, dy: activeStep === 2 ? 34 : 10 },
                    { d: 'M 332 254 L 368 238 L 348 222 Z', dx: activeStep === 2 ? 26 : 6, dy: activeStep === 2 ? 34 : 10 },
                  ].map((shard, i) => (
                    <path
                      key={i}
                      d={shard.d}
                      fill="rgba(111, 178, 247, 0.28)"
                      stroke="#fae09b"
                      strokeWidth="1.8"
                      transform={`translate(${shard.dx}, ${shard.dy})`}
                      style={{ transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
                    />
                  ))}
                </g>
              )}

              {/* Upward departing light ray in step 2 */}
              {activeStep >= 2 && (
                <g className="svg-fade-in">
                  <line x1="320" y1="150" x2="320" y2="28" stroke="url(#kavBeam)" strokeWidth="5" filter="url(#softGlow)" />
                  <polygon points="320,18 311,34 329,34" fill="#fff6d6" />
                </g>
              )}

              {showLabels && (
                <g>
                  <rect x="195" y="324" width="250" height="34" rx="17" fill="rgba(11, 17, 36, 0.88)" stroke="rgba(251, 146, 60, 0.55)" />
                  <text x="320" y="346" textAnchor="middle" fill="#ffd9c2" fontSize="13" fontWeight="700">
                    {activeStep === 0
                      ? '״וימלוך״ — רגע התלבשות האור בכלי'
                      : activeStep === 1
                      ? 'שבירת הכלים — ביטול המסך והתפרקות'
                      : '״וימת״ — הסתלקות האור חזרה למעלה'}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 17. SPARKS FALL & PARSA (PART 7 CH 1 OT 4) ==================== */}
          {diagramId === 'sparks-fall' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Upper Atzilut glow */}
              <rect x="0" y="0" width="640" height="175" fill="rgba(244, 197, 83, 0.09)" />

              {/* The PARSA boundary line */}
              <line x1="24" y1="178" x2="616" y2="178" stroke="#fae09b" strokeWidth="3" strokeDasharray="10 6" filter="url(#softGlow)" />

              {/* Ascending Light Beams above Parsa */}
              <g>
                {[200, 320, 440].map((x) => (
                  <g key={x}>
                    <line x1={x} y1="158" x2={x} y2="38" stroke="url(#kavBeam)" strokeWidth="4" filter="url(#softGlow)" />
                    <polygon points={`${x},26 ${x - 8},42 ${x + 8},42`} fill="#fff6d6" />
                  </g>
                ))}
              </g>

              {/* Descending Vessels & 288 Sparks below Parsa */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  {[
                    [160, 245],
                    [240, 285],
                    [320, 255],
                    [410, 292],
                    [485, 248],
                    [280, 322],
                    [370, 328],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <polygon
                        points={`${cx},${cy - 14} ${cx + 14},${cy + 8} ${cx - 14},${cy + 10}`}
                        fill="rgba(111, 178, 247, 0.2)"
                        stroke="#7cb8e8"
                        strokeWidth="1.4"
                      />
                      {activeStep >= 2 && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="4.5"
                          fill="#fae09b"
                          filter="url(#strongGlow)"
                          className="svg-pulse-slow"
                          style={{ animationDelay: `${idx * 0.25}s` }}
                        />
                      )}
                    </g>
                  ))}
                </g>
              )}

              {showLabels && (
                <g>
                  <text x="320" y="96" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                    האורות מסתלקים ועולים בשלמותם למעלה
                  </text>

                  <rect x="235" y="163" width="170" height="28" rx="14" fill="#0b1124" stroke="#fae09b" strokeWidth="1.5" />
                  <text x="320" y="182" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="800">
                    גבול הפרסא (מחיצה)
                  </text>

                  <text x="320" y="362" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                    {activeStep >= 2
                      ? 'הכלים ו-288 ניצוצות האור (רפ״ח ניצוצין) יורדים לעולמות בי״ע'
                      : 'הכלים השבורים יורדים אל מתחת לפרסא (מקום בי״ע)'}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ==================== 18. TIKKUN PURPOSE — THREE COLUMNS (PART 7 CH 1 OT 5) ==================== */}
          {diagramId === 'tikkun-purpose' && (
            <g>
              <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

              {/* Rising sparks from below */}
              {[180, 250, 320, 390, 460].map((x, idx) => (
                <circle
                  key={x}
                  cx={x}
                  cy="332"
                  r="4.5"
                  fill="#fae09b"
                  filter="url(#softGlow)"
                  className="svg-pulse-slow"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />
              ))}

              {/* Three Balanced Columns (Right, Left, Middle) */}
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  {/* Right Column (Chesed) */}
                  <rect x="430" y="64" width="110" height="218" rx="18" fill="rgba(244, 197, 83, 0.14)" stroke="#f4c553" strokeWidth="2" />
                  {/* Left Column (Gevurah) */}
                  <rect x="100" y="64" width="110" height="218" rx="18" fill="rgba(111, 178, 247, 0.14)" stroke="#6fb2f7" strokeWidth="2" />
                  {/* Middle Column (Tiferet / Balance) */}
                  <rect x="260" y="48" width="120" height="248" rx="20" fill="rgba(255, 246, 214, 0.18)" stroke="#ffffff" strokeWidth="2.5" filter="url(#softGlow)" />

                  {/* Connecting balance bridges in Step 3 */}
                  {activeStep >= 2 && (
                    <g stroke="#fae09b" strokeWidth="2.2" opacity="0.88">
                      <line x1="210" y1="120" x2="260" y2="120" />
                      <line x1="380" y1="120" x2="430" y2="120" />
                      <line x1="210" y1="220" x2="260" y2="220" />
                      <line x1="380" y1="220" x2="430" y2="220" />
                    </g>
                  )}
                </g>
              )}

              {showLabels && (
                <g>
                  {activeStep >= 1 && (
                    <g>
                      <text x="485" y="164" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">קו ימין</text>
                      <text x="485" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">חסד והשפעה</text>

                      <text x="320" y="164" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">קו אמצעי</text>
                      <text x="320" y="186" textAnchor="middle" fill="#fae09b" fontSize="11.5">איזון וחיבור</text>

                      <text x="155" y="164" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">קו שמאל</text>
                      <text x="155" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">גבורה ורצון</text>
                    </g>
                  )}

                  <text x="320" y="362" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                    {activeStep === 0
                      ? 'רפ״ח הניצוצות עולים מבי״ע לצורך בניית עולם התיקון'
                      : 'תיקון הקווים: שלושה עמודים מחוברים יוצרים כלי חזק שלא נשבר'}
                  </text>
                </g>
              )}
            </g>
          )}

          <Suspense fallback={null}>
            {/* Part 7 Chapters 2–5 Diagrams */}
            {diagramId.startsWith('p7-') && (
              <Part7ExtraDiagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 2 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p2-') && (
              <Part2Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 3 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p3-') && (
              <Part3Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 4 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p4-') && (
              <Part4Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 5 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p5-') && (
              <Part5Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 6 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p6-') && (
              <Part6Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 8 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p8-') && (
              <Part8Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 9 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p9-') && (
              <Part9Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 10 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p10-') && (
              <Part10Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 11 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p11-') && (
              <Part11Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 12 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p12-') && (
              <Part12Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 13 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p13-') && (
              <Part13Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 14 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p14-') && (
              <Part14Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 15 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p15-') && (
              <Part15Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}

            {/* Part 16 Chapters 1–4 Diagrams */}
            {diagramId.startsWith('p16-') && (
              <Part16Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}
          </Suspense>
        </svg>

        {/* Live hover badge for Igulim */}
        {hoveredInfo && (
          <div className="diagram-hover-badge">
            <strong>ספירת {hoveredInfo.name}:</strong> {hoveredInfo.desc}
          </div>
        )}
      </div>

      {/* Interactive Controls Bar */}
      <div className="diagram-controls">
        <div className="diagram-controls-actions">
          <button
            type="button"
            className="btn-icon-text"
            onClick={handlePlayToggle}
            title={isPlaying ? 'עצור אנימציה' : 'נגן שלב אחר שלב'}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? 'עצור' : 'נגן שלב-אחר-שלב'}</span>
          </button>

          <button
            type="button"
            className="btn-icon-only"
            onClick={() => {
              setIsPlaying(false);
              setActiveStep(0);
            }}
            title="התחל מההתחלה"
          >
            <RotateCcw size={15} />
          </button>

          <button
            type="button"
            className="btn-icon-only"
            onClick={() => setShowLabels((v) => !v)}
            title={showLabels ? 'הסתר תוויות' : 'הצג תוויות'}
          >
            {showLabels ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
        </div>

        <div className="diagram-step-pills" role="tablist" aria-label="שלבי התרשים">
          {steps.map((step, idx) => (
            <button
              key={step.label}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`step-pill ${activeStep === idx ? 'active' : ''}`}
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(idx);
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Active step caption */}
      <div className="diagram-step-caption">
        <span className="step-badge">{steps[activeStep]?.label}</span>
        <p>{steps[activeStep]?.description}</p>
      </div>
    </div>
  );
};
