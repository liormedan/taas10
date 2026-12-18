import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part8DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part8Diagrams: React.FC<Part8DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P8 CH 1 OT 1: TOHU TO TIKKUN ==================== */}
      {diagramId === 'p8-tohu-to-tikkun' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Left side: Tohu (isolated points) */}
          <g opacity={activeStep === 0 ? 1 : 0.45} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { x: 110, y: 115 },
              { x: 175, y: 155 },
              { x: 95, y: 215 },
              { x: 165, y: 255 },
              { x: 135, y: 185 },
            ].map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="14"
                fill="rgba(148,163,184,0.18)"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            ))}
          </g>

          {/* Transition arrow / beam */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line
              x1="225"
              y1="185"
              x2="375"
              y2="185"
              stroke="url(#kavBeam)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#softGlow)"
            />
            <polygon points="385,185 365,174 365,196" fill="#fae09b" />
          </g>

          {/* Right side: Tikkun (connected harmonic network) */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <g stroke="#fae09b" strokeWidth="2" opacity="0.75">
              <line x1="485" y1="95" x2="430" y2="155" />
              <line x1="485" y1="95" x2="540" y2="155" />
              <line x1="430" y1="155" x2="540" y2="155" />
              <line x1="430" y1="155" x2="485" y2="215" />
              <line x1="540" y1="155" x2="485" y2="215" />
              <line x1="485" y1="215" x2="485" y2="275" />
            </g>
            {[
              { x: 485, y: 95, c: '#fff6d6' },
              { x: 430, y: 155, c: '#7cb8e8' },
              { x: 540, y: 155, c: '#fae09b' },
              { x: 485, y: 215, c: '#fde68a' },
              { x: 485, y: 275, c: '#a5b4fc' },
            ].map((node, idx) => (
              <circle
                key={idx}
                cx={node.x}
                cy={node.y}
                r="16"
                fill="rgba(250,224,155,0.22)"
                stroke={node.c}
                strokeWidth="2.4"
                filter="url(#softGlow)"
              />
            ))}
          </g>

          {showLabels && (
            <g>
              <text x="135" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="14" fontWeight="800">
                עולם התוהו (נקודים)
              </text>
              <text x="135" y="302" textAnchor="middle" fill="#94a3b8" fontSize="11.5">
                כלים בודדים ומנותקים
              </text>
              <text x="300" y="166" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">
                תהליך התיקון
              </text>
              <text x="485" y="64" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                עולם התיקון (אצילות)
              </text>
              <text x="485" y="312" textAnchor="middle" fill="#fae2a2" fontSize="11.5">
                רשת מאוחדת ומאוזנת
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מעבר מנקודות בודדות ושבירות למערכת מחוברת ויציבה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 1 OT 2: MAH FROM METZACH ==================== */}
      {diagramId === 'p8-mah-from-metzach' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Metzach de-AK source */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse
              cx="320"
              cy="68"
              rx="130"
              ry="34"
              fill="rgba(255,246,214,0.18)"
              stroke="#fff6d6"
              strokeWidth="2.5"
              filter="url(#softGlow)"
            />
          </g>

          {/* Beam of Or MaH HaChadash */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <path
              d="M 295 102 L 345 102 L 385 245 L 255 245 Z"
              fill="url(#kavBeam)"
              opacity="0.32"
            />
            <line
              x1="320"
              y1="102"
              x2="320"
              y2="242"
              stroke="url(#kavBeam)"
              strokeWidth="8"
              strokeLinecap="round"
              filter="url(#softGlow)"
            />
          </g>

          {/* Broken vessels of BoN below receiving light */}
          <g opacity={activeStep >= 2 ? 1 : 0.3} style={{ transition: 'opacity 0.5s ease' }}>
            {[175, 245, 320, 395, 465].map((cx, idx) => (
              <rect
                key={idx}
                x={cx - 26}
                y="252"
                width="52"
                height="44"
                rx="10"
                fill={activeStep >= 2 ? 'rgba(250,224,155,0.22)' : 'rgba(148,163,184,0.12)'}
                stroke={activeStep >= 2 ? '#fae09b' : '#94a3b8'}
                strokeWidth="2.2"
                style={{ transition: 'all 0.5s ease' }}
              />
            ))}
          </g>

          {showLabels && (
            <g>
              <text x="320" y="65" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">
                מצח דא״ק (רצון עליון ורחמים)
              </text>
              <text x="320" y="84" textAnchor="middle" fill="#fae2a2" fontSize="11.5">
                שורש התיקון שמעל הדינים
              </text>
              <text x="320" y="176" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                אור מ״ה החדש
              </text>
              <text x="320" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                גימטריה ״אדם״ — אור החיבור
              </text>
              <text x="320" y="279" textAnchor="middle" fill="#fff8de" fontSize="12.5" fontWeight="700">
                כלים של ב״ן המתעוררים לתיקון
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בקיעת אור מ״ה החדש ממצח דא״ק אל שברי עולם הנקודים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 1 OT 3: MENDING BROKEN KELIM ==================== */}
      {diagramId === 'p8-mending-broken-kelim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 0: Separated shards */}
          <g
            transform={activeStep >= 2 ? 'translate(0,0)' : 'translate(-18,-10)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <path
              d="M 225 130 L 312 115 L 302 205 L 220 198 Z"
              fill="rgba(124,184,232,0.22)"
              stroke={activeStep >= 1 ? '#fae09b' : '#7cb8e8'}
              strokeWidth="2.4"
            />
          </g>
          <g
            transform={activeStep >= 2 ? 'translate(0,0)' : 'translate(18,-8)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <path
              d="M 322 115 L 415 130 L 420 198 L 312 205 Z"
              fill="rgba(124,184,232,0.22)"
              stroke={activeStep >= 1 ? '#fae09b' : '#7cb8e8'}
              strokeWidth="2.4"
            />
          </g>
          <g
            transform={activeStep >= 2 ? 'translate(0,0)' : 'translate(0,18)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <path
              d="M 222 206 L 312 212 L 418 206 L 385 278 L 255 278 Z"
              fill="rgba(165,180,252,0.22)"
              stroke={activeStep >= 1 ? '#fae09b' : '#a5b4fc'}
              strokeWidth="2.4"
            />
          </g>

          {/* Golden seams of MaH */}
          <g opacity={activeStep >= 1 ? 1 : 0} style={{ transition: 'opacity 0.5s ease' }}>
            <line
              x1="316"
              y1="114"
              x2="308"
              y2="208"
              stroke="#fde68a"
              strokeWidth="4"
              filter="url(#softGlow)"
            />
            <line
              x1="222"
              y1="202"
              x2="418"
              y2="202"
              stroke="#fde68a"
              strokeWidth="4"
              filter="url(#softGlow)"
            />
          </g>

          {/* Whole glowing aura in step 2 */}
          <g opacity={activeStep >= 2 ? 1 : 0} style={{ transition: 'opacity 0.6s ease' }}>
            <ellipse
              cx="320"
              cy="196"
              rx="128"
              ry="102"
              fill="none"
              stroke="#fff6d6"
              strokeWidth="2.2"
              strokeDasharray="6 4"
              filter="url(#softGlow)"
            />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                מיזוג מ״ה (השפעה) + ב״ן (כלים)
              </text>
              <text x="145" y="196" textAnchor="middle" fill="#7cb8e8" fontSize="12.5" fontWeight="700">
                כלים של ב״ן
              </text>
              <text x="495" y="196" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">
                אור מ״ה המאחה
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                סוד המיתוק: לא זורקים שברים — מאחים אותם בזהב אור מ״ה החדש
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 2 OT 1: RIGHT LINE CHASADIM ==================== */}
      {diagramId === 'p8-right-line-chasadim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Ghost left & middle columns for context */}
          <line x1="185" y1="68" x2="185" y2="295" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" opacity="0.4" />
          <line x1="320" y1="68" x2="320" y2="295" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" opacity="0.4" />

          {/* Right column beam */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect
              x="412"
              y="56"
              width="86"
              height="248"
              rx="22"
              fill="rgba(250,224,155,0.16)"
              stroke="#fae09b"
              strokeWidth="2.6"
              filter="url(#softGlow)"
            />
          </g>

          {/* 3 Sefirot of right line */}
          {[
            { name: 'חכמה', y: 102, min: 1 },
            { name: 'חסד', y: 180, min: 1 },
            { name: 'נצח', y: 258, min: 1 },
          ].map((s) => (
            <g key={s.name} opacity={activeStep >= s.min ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
              <circle cx="455" cy={s.y} r="28" fill="rgba(255,246,214,0.22)" stroke="#fff6d6" strokeWidth="2.2" />
              {showLabels && (
                <text x="455" y={s.y + 5} textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">
                  {s.name}
                </text>
              )}
            </g>
          ))}

          {/* Protective aura of Chasadim */}
          <g opacity={activeStep >= 2 ? 1 : 0} style={{ transition: 'opacity 0.6s ease' }}>
            <ellipse
              cx="455"
              cy="180"
              rx="78"
              ry="138"
              fill="none"
              stroke="#fde68a"
              strokeWidth="2"
              strokeDasharray="6 4"
              filter="url(#softGlow)"
            />
          </g>

          {showLabels && (
            <g>
              <text x="455" y="38" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                קו ימין — חסדים
              </text>
              <text x="245" y="168" textAnchor="middle" fill="#fae2a2" fontSize="13.5" fontWeight="700">
                תכונת ״חפץ חסד״
              </text>
              <text x="245" y="192" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                שפע, רחמים ושלווה ללא תנאי
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                קו ימין בונה את מעטפת החסדים המגנה שבלעדיה אין קיום לאור
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 2 OT 2: LEFT LINE CHOCHMA ==================== */}
      {diagramId === 'p8-left-line-chochma' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right column softly visible in step 2 */}
          <g opacity={activeStep >= 2 ? 0.65 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="412" y="56" width="86" height="248" rx="22" fill="rgba(250,224,155,0.1)" stroke="#fae09b" strokeWidth="2" strokeDasharray="5 4" />
          </g>

          {/* Left column beam */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect
              x="142"
              y="56"
              width="86"
              height="248"
              rx="22"
              fill="rgba(124,184,232,0.18)"
              stroke="#7cb8e8"
              strokeWidth="2.6"
              filter="url(#softGlow)"
            />
          </g>

          {/* 3 Sefirot of left line */}
          {[
            { name: 'בינה', y: 102, min: 1 },
            { name: 'גבורה', y: 180, min: 1 },
            { name: 'הוד', y: 258, min: 1 },
          ].map((s) => (
            <g key={s.name} opacity={activeStep >= s.min ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
              <circle cx="185" cy={s.y} r="28" fill="rgba(124,184,232,0.24)" stroke="#cde5ff" strokeWidth="2.2" />
              {showLabels && (
                <text x="185" y={s.y + 5} textAnchor="middle" fill="#e0f2fe" fontSize="13.5" fontWeight="800">
                  {s.name}
                </text>
              )}
            </g>
          ))}

          {/* Tension arrows in step 2 */}
          <g opacity={activeStep >= 2 ? 1 : 0} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="242" y1="180" x2="398" y2="180" stroke="#a5b4fc" strokeWidth="2.5" strokeDasharray="6 4" />
          </g>

          {showLabels && (
            <g>
              <text x="185" y="38" textAnchor="middle" fill="#cde5ff" fontSize="14.5" fontWeight="800">
                קו שמאל — חכמה ודין
              </text>
              <text x="455" y="38" textAnchor="middle" fill="#fae09b" fontSize="13" opacity={activeStep >= 2 ? 0.9 : 0.35}>
                קו ימין (חסדים)
              </text>
              <text x="320" y="164" textAnchor="middle" fill="#a5b4fc" fontSize="12.5" fontWeight="700" opacity={activeStep >= 2 ? 1 : 0.35}>
                מתח הדורש הכרעה
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                קו שמאל מעורר שאיפה לחכמה ולדיוק — אך זקוק לאיזון הקו האמצעי
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 2 OT 3: MIDDLE LINE BALANCE ==================== */}
      {diagramId === 'p8-middle-line-balance' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Left & Right columns */}
          <rect x="122" y="74" width="76" height="222" rx="18" fill="rgba(124,184,232,0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
          <rect x="442" y="74" width="76" height="222" rx="18" fill="rgba(250,224,155,0.16)" stroke="#fae09b" strokeWidth="2.2" />

          {/* Connecting arcs in step 1+ */}
          <g opacity={activeStep >= 1 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 198 135 Q 260 112 280 148" fill="none" stroke="#7cb8e8" strokeWidth="2.4" />
            <path d="M 442 135 Q 380 112 360 148" fill="none" stroke="#fae09b" strokeWidth="2.4" />
            <path d="M 198 228 Q 260 250 280 215" fill="none" stroke="#7cb8e8" strokeWidth="2.4" />
            <path d="M 442 228 Q 380 250 360 215" fill="none" stroke="#fae09b" strokeWidth="2.4" />
          </g>

          {/* Middle line */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect
              x="274"
              y="46"
              width="92"
              height="268"
              rx="22"
              fill="rgba(255,246,214,0.2)"
              stroke="#fff6d6"
              strokeWidth="2.8"
              filter="url(#softGlow)"
            />
          </g>

          {/* Middle line nodes */}
          {[
            { name: 'כתר / דעת', y: 84, min: 1 },
            { name: 'תפארת', y: 178, min: 1 },
            { name: 'יסוד / מלכות', y: 274, min: 2 },
          ].map((n) => (
            <g key={n.name} opacity={activeStep >= n.min ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
              <circle cx="320" cy={n.y} r="28" fill="rgba(250,224,155,0.26)" stroke="#fff8de" strokeWidth="2.2" />
              {showLabels && (
                <text x="320" y={n.y + 4} textAnchor="middle" fill="#fff8de" fontSize="11.5" fontWeight="800">
                  {n.name}
                </text>
              )}
            </g>
          ))}

          {showLabels && (
            <g>
              <text x="160" y="56" textAnchor="middle" fill="#7cb8e8" fontSize="13.5" fontWeight="800">
                שמאל (חכמה)
              </text>
              <text x="480" y="56" textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">
                ימין (חסדים)
              </text>
              <text x="320" y="34" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                קו אמצעי (מכריע)
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הכרעת הקו האמצעי: חכמה מתלבשת בתוך חסדים בהרמוניה שלמה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 3 OT 1: ATIK AND ARICH ANPIN ==================== */}
      {diagramId === 'p8-atik-arich-anpin' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Rays downward in step 2 */}
          <g opacity={activeStep >= 2 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            {[210, 265, 320, 375, 430].map((x) => (
              <line
                key={x}
                x1="320"
                y1="230"
                x2={x}
                y2="316"
                stroke="url(#kavBeam)"
                strokeWidth="3"
                opacity="0.7"
              />
            ))}
          </g>

          {/* Arich Anpin outer shell */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <circle
              cx="320"
              cy="168"
              r="116"
              fill="rgba(250,224,155,0.14)"
              stroke="#fae09b"
              strokeWidth="2.8"
              filter="url(#softGlow)"
            />
          </g>

          {/* Atik inner core */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <circle
              cx="320"
              cy="168"
              r="58"
              fill="rgba(255,248,220,0.3)"
              stroke="#ffffff"
              strokeWidth="2.8"
              filter="url(#softGlow)"
            />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="164" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">
                עתיק
              </text>
              <text x="320" y="184" textAnchor="middle" fill="#fff6d6" fontSize="11">
                פנימיות הכתר
              </text>
              <text x="320" y="84" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                אריך אנפין (חיצוניות הכתר — רחמים)
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                עתיק ואריך אנפין: כתר האחדות והסבלנות המחייה את כל עולם האצילות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 3 OT 2: FIVE PARTZUFIM ATZILUT ==================== */}
      {diagramId === 'p8-five-partzufim-atzilut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* 1. Atik & Arich Anpin (Top) */}
          <g opacity={activeStep >= 0 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect
              x="210"
              y="36"
              width="220"
              height="56"
              rx="16"
              fill="rgba(255,248,220,0.22)"
              stroke="#fff6d6"
              strokeWidth="2.5"
              filter="url(#softGlow)"
            />
          </g>

          {/* 2. Abba & Ima (Middle-top, facing each other) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="348" y="118" width="150" height="62" rx="16" fill="rgba(250,224,155,0.2)" stroke="#fae09b" strokeWidth="2.4" />
            <rect x="142" y="118" width="150" height="62" rx="16" fill="rgba(124,184,232,0.2)" stroke="#7cb8e8" strokeWidth="2.4" />
            <line x1="292" y1="149" x2="348" y2="149" stroke="#fff6d6" strokeWidth="3.5" filter="url(#softGlow)" />
          </g>

          {/* 3. Zeir Anpin & Nukva (Bottom) */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="225" y="206" width="190" height="54" rx="16" fill="rgba(165,180,252,0.22)" stroke="#a5b4fc" strokeWidth="2.4" />
            <rect x="245" y="274" width="150" height="44" rx="14" fill="rgba(244,197,83,0.18)" stroke="#f4c553" strokeWidth="2.2" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="69" textAnchor="middle" fill="#fff8de" fontSize="14" fontWeight="800">
                עתיק ואריך אנפין (כתר)
              </text>
              <text x="423" y="154" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                אבא (חכמה)
              </text>
              <text x="217" y="154" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                אמא (בינה)
              </text>
              <text x="320" y="238" textAnchor="middle" fill="#e0e7ff" fontSize="14" fontWeight="800">
                זעיר אנפין (חג״ת נה״י)
              </text>
              <text x="320" y="301" textAnchor="middle" fill="#fae2a2" fontSize="13.5" fontWeight="800">
                נוקבא (מלכות)
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                חמשת פרצופי אצילות — התיקון השלם של שבעת המלכים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 3 OT 3: HITKALELUT TEN IN TEN ==================== */}
      {diagramId === 'p8-hitkalelut-ten-in-ten' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer main sefira */}
          <circle
            cx="320"
            cy="176"
            r="118"
            fill="rgba(250,224,155,0.12)"
            stroke="#fae09b"
            strokeWidth="2.8"
            filter="url(#softGlow)"
          />

          {/* 10 inner mini-sefirot in step 1+ */}
          <g opacity={activeStep >= 1 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { x: 320, y: 90 },
              { x: 372, y: 112 },
              { x: 268, y: 112 },
              { x: 386, y: 162 },
              { x: 254, y: 162 },
              { x: 320, y: 162 },
              { x: 372, y: 214 },
              { x: 268, y: 214 },
              { x: 320, y: 228 },
              { x: 320, y: 264 },
            ].map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="13"
                fill="rgba(255,248,220,0.28)"
                stroke="#fff6d6"
                strokeWidth="2"
              />
            ))}
          </g>

          {/* Connecting web in step 2 */}
          <g opacity={activeStep >= 2 ? 0.75 : 0} style={{ transition: 'opacity 0.5s ease' }} stroke="#7cb8e8" strokeWidth="1.6">
            <line x1="320" y1="90" x2="372" y2="112" />
            <line x1="320" y1="90" x2="268" y2="112" />
            <line x1="268" y1="112" x2="372" y2="112" />
            <line x1="254" y1="162" x2="386" y2="162" />
            <line x1="268" y1="214" x2="372" y2="214" />
            <line x1="320" y1="90" x2="320" y2="264" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="38" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                כל ספירה כלולה מעשר ספירות (10×10)
              </text>
              <text x="128" y="176" textAnchor="middle" fill="#cde5ff" fontSize="12.5" fontWeight="700">
                חסד שבגבורה
              </text>
              <text x="512" y="176" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">
                גבורה שבחסד
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                סוד ההתכללות: אף ספירה אינה פועלת לבדה — כולן משקפות ומחזקות זו את זו
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 4 OT 1: ATZILUT UNITY ==================== */}
      {diagramId === 'p8-atzilut-unity' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer protective unity ring in step 2 */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.6s ease' }}>
            <circle
              cx="320"
              cy="176"
              r="128"
              fill="rgba(255,248,220,0.08)"
              stroke="#fff6d6"
              strokeWidth="2.8"
              filter="url(#softGlow)"
            />
          </g>

          {/* 5 Partzufim petals converging to unity center */}
          {[
            { name: 'עתיק/א״א', x: 320, y: 78 },
            { name: 'אבא', x: 422, y: 146 },
            { name: 'אמא', x: 218, y: 146 },
            { name: 'ז״א', x: 382, y: 254 },
            { name: 'נוקבא', x: 258, y: 254 },
          ].map((p) => (
            <g key={p.name}>
              <line
                x1={p.x}
                y1={p.y}
                x2="320"
                y2="176"
                stroke="#fae09b"
                strokeWidth={activeStep >= 1 ? 3 : 1.5}
                opacity={activeStep >= 1 ? 0.9 : 0.35}
                style={{ transition: 'all 0.5s ease' }}
              />
              <circle cx={p.x} cy={p.y} r="28" fill="rgba(250,224,155,0.2)" stroke="#fae09b" strokeWidth="2.2" />
              {showLabels && (
                <text x={p.x} y={p.y + 4} textAnchor="middle" fill="#fff8de" fontSize="11.5" fontWeight="800">
                  {p.name}
                </text>
              )}
            </g>
          ))}

          {/* Unity center */}
          <circle
            cx="320"
            cy="176"
            r={activeStep >= 1 ? 38 : 26}
            fill="rgba(255,255,255,0.34)"
            stroke="#ffffff"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'all 0.5s ease' }}
          />

          {showLabels && (
            <g>
              <text x="320" y="181" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
                אחדות
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                עולם האצילות — ״איהו וגרמוהי חד״ ו״לא יגורך רע״
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 4 OT 2: PARSA BOUNDARY ==================== */}
      {diagramId === 'p8-parsa-boundary' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Above Parsa: Atzilut */}
          <rect
            x="90"
            y="38"
            width="460"
            height="110"
            rx="18"
            fill="rgba(255,246,214,0.18)"
            stroke="#fff6d6"
            strokeWidth="2.4"
            filter="url(#softGlow)"
          />

          {/* Parsa line */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <line
              x1="64"
              y1="176"
              x2="576"
              y2="176"
              stroke="#fae09b"
              strokeWidth="6"
              strokeDasharray="12 6"
              filter="url(#softGlow)"
            />
          </g>

          {/* Filtered rays & BIYA below */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            {[200, 320, 440].map((x) => (
              <line key={x} x1={x} y1="150" x2={x} y2="210" stroke="url(#kavBeam)" strokeWidth="3.5" opacity="0.75" />
            ))}
            {[
              { name: 'בריאה', y: 210, c: '#a5b4fc' },
              { name: 'יצירה', y: 252, c: '#7cb8e8' },
              { name: 'עשייה', y: 294, c: '#94a3b8' },
            ].map((w) => (
              <g key={w.name}>
                <rect x="130" y={w.y} width="380" height="34" rx="10" fill="rgba(124,184,232,0.14)" stroke={w.c} strokeWidth="2" />
                {showLabels && (
                  <text x="320" y={w.y + 22} textAnchor="middle" fill={w.c} fontSize="13.5" fontWeight="800">
                    עולם ה{w.name}
                  </text>
                )}
              </g>
            ))}
          </g>

          {showLabels && (
            <g>
              <text x="320" y="88" textAnchor="middle" fill="#fff8de" fontSize="16" fontWeight="800">
                עולם האצילות (אחדות שלמה)
              </text>
              <text x="320" y="114" textAnchor="middle" fill="#fae2a2" fontSize="12">
                מעל הפרסא — אורות וכלים באחדות מלאה
              </text>
              <text x="320" y="168" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
                הפרסא — גבול שמירה וסינון
              </text>
              <text x="320" y="358" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הפרסא מגנה על אצילות ומעבירה הארה מדודה ובטוחה אל בי״ע
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P8 CH 4 OT 3: GATEWAY TO PART 9 ==================== */}
      {diagramId === 'p8-gateway-part9' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Three pillar milestones from Part 8 */}
          {[
            { label: 'אור מ״ה', sub: 'ושלושת הקווים', x: 475, min: 0, c: '#fae09b' },
            { label: '5 פרצופים', sub: 'והתכללות', x: 320, min: 1, c: '#a5b4fc' },
            { label: 'שער חלק ט׳', sub: 'זיווגי אצילות', x: 165, min: 2, c: '#fff6d6' },
          ].map((step) => (
            <g key={step.label} opacity={activeStep >= step.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <rect
                x={step.x - 66}
                y="108"
                width="132"
                height="136"
                rx="20"
                fill="rgba(255,248,220,0.12)"
                stroke={step.c}
                strokeWidth="2.6"
                filter={step.min === 2 && activeStep >= 2 ? 'url(#softGlow)' : undefined}
              />
              {showLabels && (
                <g>
                  <text x={step.x} y="164" textAnchor="middle" fill={step.c} fontSize="14.5" fontWeight="800">
                    {step.label}
                  </text>
                  <text x={step.x} y="190" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                    {step.sub}
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Connecting arrows RTL */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="406" y1="176" x2="390" y2="176" stroke="#fae09b" strokeWidth="3.5" />
          </g>
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="250" y1="176" x2="234" y2="176" stroke="#fff6d6" strokeWidth="3.5" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="64" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">
                השלמת מבנה עולם האצילות — ופתיחת השער לחלק ט׳
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מבניין הפרצופים (חלק ח׳) אל החיים והזיווגים של עולם האצילות (חלק ט׳)
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
