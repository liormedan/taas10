import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part16DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part16Diagrams: React.FC<Part16DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P16 CH 1 OT 1: OLAM HABRIA ==================== */}
      {diagramId === 'p16-olam-habria' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Atzilut band */}
          <rect x="70" y="26" width="500" height="66" rx="14" fill="rgba(255,248,220,0.16)" stroke="#fff6d6" strokeWidth="2.2" />
          {/* Parsa line */}
          <line x1="56" y1="112" x2="584" y2="112" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="10 6" />
          {/* Beam passing through Parsa */}
          <rect
            x="312"
            y="92"
            width="16"
            height={activeStep >= 1 ? 70 : 20}
            fill="url(#kavBeam)"
            opacity={activeStep >= 1 ? 0.9 : 0.35}
            style={{ transition: 'all 0.5s ease' }}
          />
          {/* Bria - Throne of Glory */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="105" y="148" width="430" height="162" rx="22" fill="rgba(165,180,252,0.15)" stroke="#a5b4fc" strokeWidth="2.6" />
            <rect x="135" y="168" width="370" height="84" rx="14" fill="rgba(250,224,155,0.16)" stroke="#fae09b" strokeWidth="1.8" />
          </g>
          {/* Majority good vs small separation */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="215" y="264" width="290" height="30" rx="8" fill="rgba(250,224,155,0.28)" stroke="#fae09b" strokeWidth="1.8" />
            <rect x="135" y="264" width="70" height="30" rx="8" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" strokeWidth="1.8" />
          </g>
          {showLabels && (
            <g>
              <text x="320" y="55" textAnchor="middle" fill="#fff8de" fontSize="14" fontWeight="800">
                עולם האצילות — אחדות אלוקית שלמה
              </text>
              <text x="320" y="77" textAnchor="middle" fill="#fae2a2" fontSize="11.5">
                מלכות דאצילות מאירה כלפי מטה
              </text>
              <text x="320" y="132" textAnchor="middle" fill="#fbbf24" fontSize="11.5" fontWeight="700">
                קו הפרסא (מעבר מרוכך אל הנבראים)
              </text>
              <text x="320" y="202" textAnchor="middle" fill="#e0e7ff" fontSize="15" fontWeight="800">
                עולם הבריאה — כסא הכבוד
              </text>
              <text x="320" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                שורש הנשמות • קומת בינה • ראשית "יש מאין"
              </text>
              <text x="360" y="284" textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="700">
                רוב טוב (קדושה ואור)
              </text>
              <text x="170" y="284" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                מיעוט רע
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                עולם הבריאה: העולם הזך שמתחת לפרסא — כסא לגילוי האצילות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 1 OT 2: OLAM HAYETZIRA ==================== */}
      {diagramId === 'p16-olam-hayetzira' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Fulcrum & Balance Scale */}
          <polygon points="320,272 288,312 352,312" fill="rgba(250,224,155,0.22)" stroke="#fae09b" strokeWidth="2.2" />
          <line x1="320" y1="120" x2="320" y2="272" stroke="#cbd5e1" strokeWidth="2.6" />
          {/* Beam tilts slightly toward Good on step 2 */}
          <g
            transform={activeStep >= 2 ? 'rotate(6 320 150)' : 'rotate(0 320 150)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <line x1="140" y1="150" x2="500" y2="150" stroke="#fae09b" strokeWidth="4" strokeLinecap="round" />
            {/* Right pan (Good) */}
            <line x1="470" y1="150" x2="470" y2="210" stroke="#fae09b" strokeWidth="2" />
            <rect x="395" y="210" width="150" height="58" rx="14" fill="rgba(250,224,155,0.22)" stroke="#fae09b" strokeWidth="2.4" />
            {/* Left pan (Concealment / Evil) */}
            <line x1="170" y1="150" x2="170" y2="210" stroke="#94a3b8" strokeWidth="2" />
            <rect x="95" y="210" width="150" height="58" rx="14" fill="rgba(100,116,139,0.22)" stroke="#94a3b8" strokeWidth="2.4" />
          </g>
          {/* Choice crown glow on step 2 */}
          <circle
            cx="320"
            cy="82"
            r={activeStep >= 2 ? 32 : 22}
            fill="rgba(124,184,232,0.24)"
            stroke="#7cb8e8"
            strokeWidth="2.4"
            filter="url(#softGlow)"
            opacity={activeStep >= 1 ? 1 : 0.3}
            style={{ transition: 'all 0.5s ease' }}
          />
          {showLabels && (
            <g>
              <text x="320" y="86" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="800">
                בחירה
              </text>
              <text x="470" y="236" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">
                חצי טוב
              </text>
              <text x="470" y="256" textAnchor="middle" fill="#fde68a" fontSize="11">
                קדושה והשפעה
              </text>
              <text x="170" y="236" textAnchor="middle" fill="#e2e8f0" fontSize="13.5" fontWeight="800">
                חצי רע
              </text>
              <text x="170" y="256" textAnchor="middle" fill="#94a3b8" fontSize="11">
                הסתרה ואנוכיות
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                עולם היצירה (ו׳ קצוות): איזון שווה שמאפשר להכריע את הכף בבחירה חופשית
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 1 OT 3: OLAM HAASIYA ==================== */}
      {diagramId === 'p16-olam-haasiya' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Three descending bands */}
          <rect x="110" y="32" width="420" height="52" rx="12" fill="rgba(165,180,252,0.16)" stroke="#a5b4fc" strokeWidth="2" />
          <rect x="110" y="96" width="420" height="52" rx="12" fill="rgba(124,184,232,0.14)" stroke="#7cb8e8" strokeWidth="2" />
          {/* Asiya deep box */}
          <rect x="85" y="164" width="470" height="148" rx="18" fill="rgba(15,23,42,0.72)" stroke="#64748b" strokeWidth="2.4" />
          {/* Hidden sparks inside Asiya */}
          {[
            { cx: 165, cy: 235 },
            { cx: 255, cy: 265 },
            { cx: 320, cy: 228 },
            { cx: 395, cy: 268 },
            { cx: 475, cy: 236 },
          ].map((s, idx) => (
            <g key={idx} opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
              <circle
                cx={s.cx}
                cy={s.cy}
                r={activeStep >= 2 ? 12 : 6}
                fill="#fae09b"
                filter="url(#softGlow)"
                style={{ transition: 'all 0.5s ease' }}
              />
            </g>
          ))}
          {activeStep >= 2 && (
            <rect x="312" y="164" width="16" height="148" fill="url(#kavBeam)" opacity="0.65" />
          )}
          {showLabels && (
            <g>
              <text x="320" y="63" textAnchor="middle" fill="#e0e7ff" fontSize="13.5" fontWeight="700">
                בריאה — רוב טוב ומיעוט רע
              </text>
              <text x="320" y="127" textAnchor="middle" fill="#cde5ff" fontSize="13.5" fontWeight="700">
                יצירה — חצי טוב וחצי רע
              </text>
              <text x="320" y="196" textAnchor="middle" fill="#f8fafc" fontSize="14.5" fontWeight="800">
                עולם העשייה — רוב הסתרה ומיעוט טוב
              </text>
              <text x="320" y="298" textAnchor="middle" fill="#fde68a" fontSize="11.5">
                ניצוצות קדושה חבויים המחכים למעשה האדם
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                דווקא בחשכת עולם העשייה כל מעשה טוב הופך למגדלור של אור
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 2 OT 1: PRAYER ASCENT ==================== */}
      {diagramId === 'p16-prayer-ascent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { label: 'עשייה', sub: 'קורבנות', x: 115, y: 244, c: '#94a3b8', min: 0 },
            { label: 'יצירה', sub: 'פסוקי דזמרא', x: 252, y: 186, c: '#7cb8e8', min: 0 },
            { label: 'בריאה', sub: 'קריאת שמע', x: 388, y: 128, c: '#a5b4fc', min: 1 },
            { label: 'אצילות', sub: 'שמונה עשרה', x: 525, y: 68, c: '#fff6d6', min: 2 },
          ].map((step) => (
            <g key={step.label} opacity={activeStep >= step.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <rect
                x={step.x - 58}
                y={step.y}
                width="116"
                height="62"
                rx="14"
                fill="rgba(255,255,255,0.08)"
                stroke={step.c}
                strokeWidth="2.4"
              />
              {showLabels && (
                <g>
                  <text x={step.x} y={step.y + 27} textAnchor="middle" fill={step.c} fontSize="14" fontWeight="800">
                    {step.label}
                  </text>
                  <text x={step.x} y={step.y + 47} textAnchor="middle" fill="#cbd5e1" fontSize="11">
                    {step.sub}
                  </text>
                </g>
              )}
            </g>
          ))}
          {/* Connecting upward diagonal beam */}
          <line
            x1="150"
            y1="244"
            x2={activeStep >= 2 ? 495 : activeStep >= 1 ? 360 : 230}
            y2={activeStep >= 2 ? 98 : activeStep >= 1 ? 156 : 210}
            stroke="#fae09b"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            filter="url(#softGlow)"
            style={{ transition: 'all 0.5s ease' }}
          />
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              סולם התפילה היומי: ארבע מדרגות המרימות את הלב והעולמות מעשייה עד אצילות
            </text>
          )}
        </g>
      )}

      {/* ==================== P16 CH 2 OT 2: SHABBAT ASCENT ==================== */}
      {diagramId === 'p16-shabbat-ascent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Background slots */}
          {[
            { name: 'מקום אצילות', y: 30, c: '#fff6d6' },
            { name: 'מקום בריאה', y: 102, c: '#a5b4fc' },
            { name: 'מקום יצירה', y: 174, c: '#7cb8e8' },
            { name: 'מקום עשייה', y: 246, c: '#94a3b8' },
          ].map((slot) => (
            <g key={slot.name}>
              <rect x="76" y={slot.y} width="488" height="58" rx="12" fill="rgba(255,255,255,0.03)" stroke={slot.c} strokeWidth="1.4" strokeDasharray="6 5" opacity="0.6" />
              {showLabels && (
                <text x="150" y={slot.y + 34} textAnchor="middle" fill={slot.c} fontSize="11.5" opacity="0.85">
                  {slot.name}
                </text>
              )}
            </g>
          ))}
          {/* Moving worlds — shift up 72px on step >= 1 */}
          {[
            { name: 'עולם הבריאה', baseY: 108, c: '#a5b4fc', fill: 'rgba(165,180,252,0.26)' },
            { name: 'עולם היצירה', baseY: 180, c: '#7cb8e8', fill: 'rgba(124,184,232,0.24)' },
            { name: 'עולם העשייה', baseY: 252, c: '#fae09b', fill: 'rgba(250,224,155,0.22)' },
          ].map((w) => {
            const dy = activeStep >= 1 ? -72 : 0;
            return (
              <g key={w.name} transform={`translate(0, ${dy})`} style={{ transition: 'transform 0.6s ease' }}>
                <rect
                  x="230"
                  y={w.baseY}
                  width="314"
                  height="46"
                  rx="12"
                  fill={w.fill}
                  stroke={activeStep >= 2 ? '#fff6d6' : w.c}
                  strokeWidth={activeStep >= 2 ? '2.8' : '2.2'}
                  filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
                />
                {showLabels && (
                  <text x="387" y={w.baseY + 28} textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800">
                    {w.name} {activeStep >= 1 ? '▲ עלה קומה!' : ''}
                  </text>
                )}
              </g>
            );
          })}
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עליית העולמות בשבת ובמועד: עשייה ליצירה, יצירה לבריאה ובריאה לאצילות
            </text>
          )}
        </g>
      )}

      {/* ==================== P16 CH 2 OT 3: BLESSING DESCENT ==================== */}
      {diagramId === 'p16-blessing-descent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Source crown */}
          <ellipse cx="320" cy="64" rx="185" ry="34" fill="rgba(255,248,220,0.2)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {/* Descending golden cascade */}
          <rect
            x="306"
            y="96"
            width="28"
            height={activeStep >= 1 ? 196 : 50}
            rx="12"
            fill="url(#kavBeam)"
            opacity={activeStep >= 1 ? 0.85 : 0.35}
            style={{ transition: 'all 0.5s ease' }}
          />
          {/* Three receiving worlds */}
          {[
            { label: 'עולם הבריאה — שפע מחודש', y: 132, c: '#a5b4fc', min: 1 },
            { label: 'עולם היצירה — חיות ומידות', y: 196, c: '#7cb8e8', min: 1 },
            { label: 'עולם העשייה — ברכה ורשימו לשבוע', y: 260, c: '#fae09b', min: 2 },
          ].map((b) => (
            <g key={b.label} opacity={activeStep >= b.min ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x="118" y={b.y} width="404" height="46" rx="14" fill="rgba(255,255,255,0.07)" stroke={b.c} strokeWidth="2.2" />
              {showLabels && (
                <text x="320" y={b.y + 28} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">
                  {b.label}
                </text>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="69" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">
                מקור השפע והגדלות באצילות
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הירידה המחודשת: העולמות חוזרים למקומם ומורידים ברכה ורשימו לששת ימי המעשה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 3 OT 1: FREE CHOICE SPARKS ==================== */}
      {diagramId === 'p16-free-choice-sparks' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Upper holiness dome */}
          <rect x="140" y="28" width="360" height="58" rx="18" fill="rgba(255,248,220,0.16)" stroke="#fff6d6" strokeWidth="2.4" />
          {/* Lower Asiya field */}
          <rect x="75" y="196" width="490" height="116" rx="18" fill="rgba(15,23,42,0.68)" stroke="#64748b" strokeWidth="2" />
          {/* Soul in center */}
          <circle cx="320" cy="144" r="34" fill="rgba(124,184,232,0.26)" stroke="#7cb8e8" strokeWidth="2.6" filter="url(#softGlow)" />
          {/* Sparks rising when activeStep >= 2 */}
          {[140, 220, 320, 420, 500].map((x, i) => (
            <g
              key={x}
              transform={`translate(0, ${activeStep >= 2 ? -150 : activeStep >= 1 ? -40 : 0})`}
              style={{ transition: `transform ${0.5 + i * 0.08}s ease` }}
            >
              <circle cx={x} cy="258" r="10" fill="#fae09b" filter="url(#softGlow)" />
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="62" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">
                אוצר הקדושה — שיבת הניצוצות
              </text>
              <text x="320" y="149" textAnchor="middle" fill="#e0f2fe" fontSize="12.5" fontWeight="800">
                נשמת האדם
              </text>
              <text x="320" y="294" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                שדה ההסתרה בעולם העשייה — איסוף הניצוצות בבחירה חופשית
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שליחות האדם: לזהות את הניצוצות החבויים ולהעלותם מן ההסתרה אל הקדושה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 3 OT 2: TORAH MITZVOT MAN ==================== */}
      {diagramId === 'p16-torah-mitzvot-man' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top Atzilut */}
          <rect x="115" y="30" width="410" height="64" rx="16" fill="rgba(255,248,220,0.16)" stroke="#fff6d6" strokeWidth="2.4" />
          {/* Bottom Human Action */}
          <rect x="115" y="242" width="410" height="68" rx="16" fill="rgba(124,184,232,0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
          {/* Rising MAN column (right side) */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="380" y="96" width="22" height="144" rx="10" fill="rgba(165,180,252,0.55)" stroke="#a5b4fc" strokeWidth="2" />
            <polygon points="391,92 374,116 408,116" fill="#a5b4fc" />
          </g>
          {/* Descending MAD column (left side) */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="238" y="96" width="22" height="144" rx="10" fill="url(#kavBeam)" stroke="#fae09b" strokeWidth="2" />
            <polygon points="249,244 232,220 266,220" fill="#fae09b" />
          </g>
          {showLabels && (
            <g>
              <text x="320" y="67" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">
                עולם האצילות — שפע עליון וזיווג חדש
              </text>
              <text x="485" y="168" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontWeight="800">
                עליית מ״ן
              </text>
              <text x="485" y="188" textAnchor="middle" fill="#94a3b8" fontSize="11">
                אתערותא דלתתא
              </text>
              <text x="155" y="168" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
                ירידת מ״ד
              </text>
              <text x="155" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                שפע וברכה מלמעלה
              </text>
              <text x="320" y="272" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontWeight="800">
                תורה ומצוות בהשוואת צורה
              </text>
              <text x="320" y="294" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                כוונת השפעה ונתינה בעולם העשייה
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                התעוררות כנה מלמטה (מ״ן) פותחת מיד את צינורות השפע מלמעלה (מ״ד)
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 3 OT 3: DARKNESS TO LIGHT ==================== */}
      {diagramId === 'p16-darkness-to-light' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Left: Raw Ego Vessel */}
          <g opacity={activeStep === 0 ? 1 : 0.45} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="145" cy="176" r="64" fill="rgba(15,23,42,0.85)" stroke="#64748b" strokeWidth="3" />
          </g>
          {/* Center: Masach / Intention Flip */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="262" y="124" width="116" height="104" rx="18" fill="rgba(124,184,232,0.2)" stroke="#7cb8e8" strokeWidth="2.6" />
          </g>
          {/* Right: Radiant Bestowal Vessel */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="495" cy="176" r="70" fill="rgba(250,224,155,0.32)" stroke="#fff6d6" strokeWidth="3.2" filter="url(#softGlow)" />
          </g>
          {showLabels && (
            <g>
              <text x="145" y="170" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="800">
                קבלה לעצמו
              </text>
              <text x="145" y="192" textAnchor="middle" fill="#94a3b8" fontSize="11">
                חושך והסתרה
              </text>
              <text x="320" y="170" textAnchor="middle" fill="#e0f2fe" fontSize="13.5" fontWeight="800">
                היפוך הכוונה
              </text>
              <text x="320" y="192" textAnchor="middle" fill="#bae6fd" fontSize="11">
                מסך ובחירה
              </text>
              <text x="495" y="170" textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">
                קבלה להשפיע
              </text>
              <text x="495" y="192" textAnchor="middle" fill="#fde68a" fontSize="11.5">
                אור גדול ושלם!
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                יתרון האור מן החושך: לא מבטלים את הרצון לקבל — הופכים אותו לכלי של אהבה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 4 OT 1: HEART TIKKUN ==================== */}
      {diagramId === 'p16-heart-tikkun' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer converging soul nodes */}
          {[
            { cx: 130, cy: 90 },
            { cx: 510, cy: 90 },
            { cx: 105, cy: 200 },
            { cx: 535, cy: 200 },
            { cx: 170, cy: 280 },
            { cx: 470, cy: 280 },
          ].map((n, idx) => (
            <g key={idx}>
              <line
                x1={n.cx}
                y1={n.cy}
                x2="320"
                y2="178"
                stroke="#fae09b"
                strokeWidth={activeStep >= 1 ? 2.2 : 1}
                opacity={activeStep >= 1 ? 0.75 : 0.2}
                style={{ transition: 'all 0.5s ease' }}
              />
              <circle cx={n.cx} cy={n.cy} r="14" fill="rgba(165,180,252,0.28)" stroke="#a5b4fc" strokeWidth="2" />
            </g>
          ))}
          {/* Central unified heart-vessel */}
          <circle
            cx="320"
            cy="178"
            r={activeStep >= 2 ? 78 : activeStep >= 1 ? 62 : 46}
            fill="rgba(250,224,155,0.26)"
            stroke="#fff6d6"
            strokeWidth="3"
            filter="url(#softGlow)"
            style={{ transition: 'all 0.5s ease' }}
          />
          {showLabels && (
            <g>
              <text x="320" y="172" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">
                לב אחד שלם
              </text>
              <text x="320" y="195" textAnchor="middle" fill="#fde68a" fontSize="11.5">
                אחדות כל הנשמות והניצוצות
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                תיקון הלב השלם: כל רפ״ח הניצוצות וכל הנשמות מתאחדים לכלי שלם אחד
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 4 OT 2: PARSA DISSOLVED ==================== */}
      {diagramId === 'p16-parsa-dissolved' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Unified glowing backdrop when step === 2 */}
          <rect
            x="70"
            y="34"
            width="500"
            height="274"
            rx="22"
            fill={activeStep >= 2 ? 'rgba(255,248,220,0.22)' : 'rgba(255,255,255,0.03)'}
            stroke={activeStep >= 2 ? '#fff6d6' : '#475569'}
            strokeWidth={activeStep >= 2 ? '3' : '1.5'}
            filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            style={{ transition: 'all 0.6s ease' }}
          />
          {/* Atzilut upper half */}
          <rect x="92" y="52" width="456" height="96" rx="14" fill="rgba(255,248,220,0.14)" stroke="#fae09b" strokeWidth="2" />
          {/* BIYA lower half */}
          <rect x="92" y="194" width="456" height="96" rx="14" fill={activeStep >= 2 ? 'rgba(255,248,220,0.16)' : 'rgba(124,184,232,0.14)'} stroke={activeStep >= 2 ? '#fae09b' : '#7cb8e8'} strokeWidth="2" style={{ transition: 'all 0.6s ease' }} />
          {/* Parsa divider dissolving */}
          <line
            x1="60"
            y1="171"
            x2="580"
            y2="171"
            stroke="#f59e0b"
            strokeWidth={activeStep === 0 ? 4.5 : activeStep === 1 ? 2 : 0}
            strokeDasharray={activeStep === 1 ? '6 14' : '12 6'}
            opacity={activeStep >= 2 ? 0 : activeStep === 1 ? 0.55 : 1}
            style={{ transition: 'all 0.6s ease' }}
          />
          {showLabels && (
            <g>
              <text x="320" y="105" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">
                עולם האצילות
              </text>
              <text x="320" y="176" textAnchor="middle" fill={activeStep >= 2 ? '#fff6d6' : '#fbbf24'} fontSize="12.5" fontWeight="800">
                {activeStep >= 2 ? 'הפרסא התבטלה — אור אחד ממלא את הכול!' : activeStep === 1 ? 'הכלים מזדככים — הפרסא נמסה...' : 'קו הפרסא (מחיצת הגנה זמנית)'}
              </text>
              <text x="320" y="247" textAnchor="middle" fill={activeStep >= 2 ? '#fff8de' : '#cde5ff'} fontSize="15" fontWeight="800">
                עולמות בי״ע (בריאה, יצירה, עשייה)
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                ביטול הפרסא: כשהכלים טהורים לחלוטין, אצילות ובי״ע מתאחדים באור אחד
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P16 CH 4 OT 3: GRAND FINALE CIRCLE ==================== */}
      {diagramId === 'p16-grand-finale-circle' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer 16-part grand circle */}
          <circle
            cx="320"
            cy="174"
            r="128"
            fill="none"
            stroke="#fae09b"
            strokeWidth={activeStep >= 2 ? '4' : '2.2'}
            strokeDasharray={activeStep >= 2 ? 'none' : '12 8'}
            filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            style={{ transition: 'all 0.6s ease' }}
          />
          {/* Inner radiant Ein Sof core */}
          <circle
            cx="320"
            cy="174"
            r={activeStep >= 2 ? 64 : 44}
            fill="rgba(255,248,220,0.28)"
            stroke="#fff6d6"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'all 0.6s ease' }}
          />
          {/* 4 cardinal milestone badges around the circle */}
          {[
            { label: 'אור אין סוף', sub: 'חלק א׳ • התחלה', x: 320, y: 46, c: '#fff6d6', min: 0 },
            { label: 'א״ק ונקודים', sub: 'חלקים ב׳–ז׳', x: 470, y: 174, c: '#a5b4fc', min: 1 },
            { label: 'אצילות ובי״ע', sub: 'חלקים ח׳–ט״ו', x: 320, y: 302, c: '#7cb8e8', min: 1 },
            { label: 'גמר התיקון', sub: 'חלק ט״ז • סיום!', x: 170, y: 174, c: '#fae09b', min: 2 },
          ].map((m) => (
            <g key={m.label} opacity={activeStep >= m.min ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x={m.x - 62} y={m.y - 22} width="124" height="44" rx="12" fill="rgba(15,23,42,0.88)" stroke={m.c} strokeWidth="2.2" />
              {showLabels && (
                <g>
                  <text x={m.x} y={m.y - 3} textAnchor="middle" fill={m.c} fontSize="12.5" fontWeight="800">
                    {m.label}
                  </text>
                  <text x={m.x} y={m.y + 14} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                    {m.sub}
                  </text>
                </g>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="170" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">
                אור אין סוף
              </text>
              <text x="320" y="190" textAnchor="middle" fill="#fde68a" fontSize="11">
                בגילוי שלם!
              </text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                סגירת המעגל של ט״ז חלקי תע״ס — מאור אין סוף ועד אור אין סוף בשמחה נצחית
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
