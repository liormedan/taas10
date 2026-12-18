import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part9DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part9Diagrams: React.FC<Part9DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P9 CH 1 OT 1: MAN AWAKENING ==================== */}
      {diagramId === 'p9-man-awakening' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Upper Partzuf */}
          <g
            opacity={activeStep >= 2 ? 1 : 0.45}
            filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            style={{ transition: 'opacity 0.5s ease' }}
          >
            <ellipse
              cx="320"
              cy="92"
              rx="150"
              ry="42"
              fill={activeStep >= 2 ? 'rgba(250, 224, 155, 0.25)' : 'rgba(255, 255, 255, 0.06)'}
              stroke="#fae09b"
              strokeWidth={activeStep >= 2 ? 3 : 1.8}
            />
          </g>

          {/* Lower Partzuf */}
          <ellipse
            cx="320"
            cy="275"
            rx="145"
            ry="38"
            fill="rgba(124, 184, 232, 0.16)"
            stroke="#7cb8e8"
            strokeWidth="2.4"
          />

          {/* Ascending MAN waves */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line
              x1="320"
              y1="234"
              x2="320"
              y2="142"
              stroke="url(#kavBeam)"
              strokeWidth="4"
              strokeDasharray="6 5"
            />
            <polygon points="320,134 311,150 329,150" fill="#7cb8e8" />
            <path
              d="M 270 232 Q 250 186 280 144"
              fill="none"
              stroke="#7cb8e8"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M 370 232 Q 390 186 360 144"
              fill="none"
              stroke="#7cb8e8"
              strokeWidth="2"
              opacity="0.7"
            />
          </g>

          {/* Radiating glow when awakened */}
          {activeStep >= 2 && (
            <g filter="url(#softGlow)">
              <circle cx="320" cy="92" r="22" fill="#fff6d6" opacity="0.85" />
            </g>
          )}

          {showLabels && (
            <g>
              <text x="320" y="88" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                הפרצוף העליון (אצילות)
              </text>
              <text x="320" y="108" textAnchor="middle" fill="#fae09b" fontSize="11.5">
                {activeStep >= 2 ? 'מתעורר ומאיר בתגובה למ״ן' : 'ממתין להתעוררות התחתון'}
              </text>
              <text x="445" y="192" textAnchor="middle" fill="#93c5fd" fontSize="12.5" fontWeight="700">
                עליית מ״ן
              </text>
              <text x="445" y="209" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                (איתערותא דלתתא)
              </text>
              <text x="320" y="272" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                התחתון — רצון וגעגוע נקי
              </text>
              <text x="320" y="292" textAnchor="middle" fill="#94a3b8" fontSize="11.5">
                חיסרון מתוקן המזמין את השפע
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                עליית מ״ן — ההתעוררות מלמטה למעלה המפעילה את האור העליון
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 1 OT 2: LACK TRIGGERS ZIVUG ==================== */}
      {diagramId === 'p9-lack-triggers-zivug' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Two Upper Partzufim moving toward each other */}
          <g style={{ transition: 'all 0.5s ease' }}>
            <circle
              cx={activeStep >= 2 ? 278 : 225}
              cy="115"
              r="52"
              fill="rgba(250, 224, 155, 0.2)"
              stroke="#fae09b"
              strokeWidth="2.5"
            />
            <circle
              cx={activeStep >= 2 ? 362 : 415}
              cy="115"
              r="52"
              fill="rgba(165, 180, 252, 0.2)"
              stroke="#a5b4fc"
              strokeWidth="2.5"
            />
          </g>

          {/* Center intersection glow */}
          {activeStep >= 2 && (
            <circle cx="320" cy="115" r="24" fill="#fff6d6" opacity="0.85" filter="url(#softGlow)" />
          )}

          {/* Lower lack core */}
          <circle
            cx="320"
            cy="275"
            r="38"
            fill="rgba(124, 184, 232, 0.18)"
            stroke="#7cb8e8"
            strokeWidth="2.5"
          />

          {/* Ascending longing beam */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="236" x2="320" y2="152" stroke="url(#kavBeam)" strokeWidth="4.5" />
            <polygon points="320,142 311,158 329,158" fill="#fae09b" />
          </g>

          {showLabels && (
            <g>
              <text
                x={activeStep >= 2 ? 245 : 225}
                y="112"
                textAnchor="middle"
                fill="#fff6d6"
                fontSize="13"
                fontWeight="800"
              >
                משפיע
              </text>
              <text
                x={activeStep >= 2 ? 395 : 415}
                y="112"
                textAnchor="middle"
                fill="#e0e7ff"
                fontSize="13"
                fontWeight="800"
              >
                מקבל
              </text>
              <text x="320" y="45" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="700">
                {activeStep >= 2 ? 'זיווג פנים בפנים — הולדת אור חדש!' : 'הפרצופים העליונים לפני המ״ן'}
              </text>
              <text x="430" y="205" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">
                חיסרון וגעגוע עולה
              </text>
              <text x="320" y="279" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="800">
                לב התחתון
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                חסרונו של התחתון נכלל בעליון ומסובב את הפרצופים פנים בפנים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 1 OT 3: MAN VS MAD ==================== */}
      {diagramId === 'p9-man-vs-mad' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top & Bottom nodes */}
          <rect
            x="210"
            y="42"
            width="220"
            height="54"
            rx="27"
            fill="rgba(250, 224, 155, 0.2)"
            stroke="#fae09b"
            strokeWidth="2.5"
          />
          <rect
            x="210"
            y="254"
            width="220"
            height="54"
            rx="27"
            fill="rgba(124, 184, 232, 0.18)"
            stroke="#7cb8e8"
            strokeWidth="2.5"
          />

          {/* Right arc: Ascending MAN */}
          <g opacity={activeStep >= 0 ? 1 : 0.2}>
            <path
              d="M 432 276 Q 525 175 434 74"
              fill="none"
              stroke="#7cb8e8"
              strokeWidth="4"
              strokeDasharray="7 4"
            />
            <polygon points="430,68 446,74 435,85" fill="#7cb8e8" />
          </g>

          {/* Left arc: Descending MAD */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <path
              d="M 208 74 Q 115 175 206 276"
              fill="none"
              stroke="#fae09b"
              strokeWidth="4.5"
              filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            />
            <polygon points="210,282 194,276 205,265" fill="#fae09b" />
          </g>

          {/* Center harmonic emblem */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="175" r="34" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2" filter="url(#softGlow)" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="74" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                עליון — מקור השפע
              </text>
              <text x="320" y="286" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                תחתון — כלי ובקשה
              </text>
              <text x="530" y="170" textAnchor="middle" fill="#93c5fd" fontSize="13.5" fontWeight="800">
                מ״ן עולה
              </text>
              <text x="530" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                (מים נוקבין)
              </text>
              <text x="110" y="170" textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">
                מ״ד יורד
              </text>
              <text x="110" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                (מים דוכרין)
              </text>
              {activeStep >= 2 && (
                <text x="320" y="180" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
                  זיווג חי
                </text>
              )}
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                דיאלוג המ״ן והמ״ד — עליית רצון מלמטה וירידת שפע מלמעלה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 2 OT 1: RAPACH ASCENT ==================== */}
      {diagramId === 'p9-rapach-ascent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* 4 Worlds horizontal bands */}
          {[
            { name: 'אצילות — בית הניצוצות', y: 34, h: 64, c: '#fae09b', bg: 'rgba(250, 224, 155, 0.2)', active: activeStep >= 2 },
            { name: 'בריאה', y: 112, h: 52, c: '#a5b4fc', bg: 'rgba(165, 180, 252, 0.14)', active: activeStep >= 1 },
            { name: 'יצירה', y: 176, h: 52, c: '#7cb8e8', bg: 'rgba(124, 184, 232, 0.14)', active: activeStep >= 1 },
            { name: 'עשייה — מקור הניצוצות', y: 240, h: 56, c: '#94a3b8', bg: 'rgba(148, 163, 184, 0.14)', active: true },
          ].map((w) => (
            <g key={w.name} opacity={w.active ? 1 : 0.35} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x="90" y={w.y} width="460" height={w.h} rx="14" fill={w.bg} stroke={w.c} strokeWidth="2" />
              {showLabels && (
                <text x="320" y={w.y + w.h / 2 + 5} textAnchor="middle" fill={w.c} fontSize="13.5" fontWeight="800">
                  {w.name}
                </text>
              )}
            </g>
          ))}

          {/* Parsa dashed line */}
          <line x1="80" y1="105" x2="560" y2="105" stroke="#fae09b" strokeWidth="1.8" strokeDasharray="6 5" opacity="0.7" />

          {/* Sparks moving upward */}
          {[150, 210, 430, 490].map((sx, i) => {
            const targetY = activeStep === 0 ? 268 : activeStep === 1 ? 170 - (i % 2) * 30 : 66;
            return (
              <circle
                key={sx}
                cx={sx}
                cy={targetY}
                r="7"
                fill="#fff6d6"
                filter="url(#softGlow)"
                style={{ transition: 'cy 0.6s ease' }}
              />
            );
          })}

          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              העלאת רפ״ח הניצוצות מדרגה אחר מדרגה מעולמות בי״ע אל עולם האצילות
            </text>
          )}
        </g>
      )}

      {/* ==================== P9 CH 2 OT 2: BIRUR SEPARATION ==================== */}
      {diagramId === 'p9-birur-separation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Filter / Prism in center */}
          <polygon
            points="320,122 390,185 320,248 250,185"
            fill="rgba(165, 180, 252, 0.22)"
            stroke="#a5b4fc"
            strokeWidth="2.5"
            opacity={activeStep >= 1 ? 1 : 0.35}
            style={{ transition: 'opacity 0.5s ease' }}
          />

          {/* Mixed state on right */}
          <g>
            <circle cx="515" cy="185" r="46" fill="rgba(148, 163, 184, 0.18)" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="502" cy="174" r="6" fill="#fae09b" />
            <circle cx="526" cy="196" r="6" fill="#fae09b" />
            <circle cx="525" cy="172" r="5" fill="#64748b" />
            <circle cx="500" cy="198" r="5" fill="#64748b" />
            <line x1="466" y1="185" x2="398" y2="185" stroke="#cbd5e1" strokeWidth="2.5" />
          </g>

          {/* Separated outputs on left */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            {/* Pure sparks up-left */}
            <path d="M 248 175 Q 190 120 140 96" fill="none" stroke="#fae09b" strokeWidth="3.5" filter="url(#softGlow)" />
            <circle cx="125" cy="90" r="28" fill="rgba(250, 224, 155, 0.24)" stroke="#fae09b" strokeWidth="2.5" filter="url(#softGlow)" />
            {/* Waste down-left */}
            <path d="M 248 195 Q 190 250 140 274" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="5 5" />
            <circle cx="125" cy="280" r="24" fill="rgba(100, 116, 139, 0.2)" stroke="#64748b" strokeWidth="2" />
          </g>

          {showLabels && (
            <g>
              <text x="515" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="800">
                ערבוביה בבי״ע
              </text>
              <text x="320" y="189" textAnchor="middle" fill="#e0e7ff" fontSize="13" fontWeight="800">
                מסננת בירור
              </text>
              <text x="125" y="52" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
                ניצוץ טהור (עולה)
              </text>
              <text x="125" y="324" textAnchor="middle" fill="#94a3b8" fontSize="12.5" fontWeight="700">
                פסולת (נושרת)
              </text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מלאכת הבירור — הפרדת האוכל והכוונה הטהורה מתוך הפסולת האנוכית
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 2 OT 3: SPARKS TO KELIM ==================== */}
      {diagramId === 'p9-sparks-to-kelim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Incoming sparks */}
          {[190, 250, 320, 390, 450].map((x, idx) => (
            <circle
              key={x}
              cx={activeStep >= 1 ? 320 + (idx - 2) * 34 : x}
              cy={activeStep >= 1 ? 215 : 270 - (idx % 2) * 20}
              r="7"
              fill="#fae09b"
              filter="url(#softGlow)"
              style={{ transition: 'all 0.6s ease' }}
            />
          ))}

          {/* Newly formed wide Kli */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.6s ease' }}>
            <path
              d="M 195 140 L 235 255 L 405 255 L 445 140 Z"
              fill={activeStep >= 2 ? 'rgba(250, 224, 155, 0.28)' : 'rgba(124, 184, 232, 0.16)'}
              stroke={activeStep >= 2 ? '#fae09b' : '#7cb8e8'}
              strokeWidth="3"
            />
          </g>

          {/* Descending Mochin filling the Kli */}
          {activeStep >= 2 && (
            <g filter="url(#softGlow)">
              <line x1="320" y1="54" x2="320" y2="165" stroke="url(#kavBeam)" strokeWidth="7" />
              <ellipse cx="320" cy="185" rx="88" ry="26" fill="#fff6d6" opacity="0.55" />
            </g>
          )}

          {showLabels && (
            <g>
              <text x="320" y="42" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">
                {activeStep >= 2 ? 'אור מוחין דגדלות ממלא את הכלי החדש' : 'ניצוצות מבוררים עולים לאצילות'}
              </text>
              <text x="320" y="294" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                {activeStep >= 1 ? 'כלי חדש ורחב שנבנה מהניצוצות' : 'ניצוצות מבוררים מתקבצים'}
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הניצוצות שעלו מבי״ע מתגבשים לכלים חדשים המרחיבים את האצילות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 3 OT 1: ABBA IMA ZON ==================== */}
      {diagramId === 'p9-abba-ima-zon' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Abba & Ima */}
          <g opacity={activeStep >= 1 ? 1 : 0.45} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="342" y="46" width="128" height="62" rx="18" fill="rgba(250, 224, 155, 0.22)" stroke="#fae09b" strokeWidth="2.5" />
            <rect x="170" y="46" width="128" height="62" rx="18" fill="rgba(165, 180, 252, 0.22)" stroke="#a5b4fc" strokeWidth="2.5" />
            {activeStep >= 1 && (
              <line x1="298" y1="77" x2="342" y2="77" stroke="#fff6d6" strokeWidth="4" filter="url(#softGlow)" />
            )}
          </g>

          {/* Mochin arrow from Abba & Ima to ZON */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="112" x2="320" y2="174" stroke="url(#kavBeam)" strokeWidth="4.5" />
            <polygon points="320,182 311,166 329,166" fill="#fae09b" />
          </g>

          {/* ZA & Nukva */}
          <g opacity={activeStep >= 2 ? 1 : 0.45} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="342" y="186" width="128" height="62" rx="18" fill="rgba(124, 184, 232, 0.22)" stroke="#7cb8e8" strokeWidth="2.5" />
            <rect x="170" y="186" width="128" height="62" rx="18" fill="rgba(196, 181, 253, 0.22)" stroke="#c4b5fd" strokeWidth="2.5" />
            {activeStep >= 2 && (
              <line x1="298" y1="217" x2="342" y2="217" stroke="#fff6d6" strokeWidth="4" filter="url(#softGlow)" />
            )}
          </g>

          {/* Outflow to BIYA */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="252" x2="320" y2="296" stroke="#fae09b" strokeWidth="4" />
            <polygon points="320,304 312,290 328,290" fill="#fae09b" />
          </g>

          {showLabels && (
            <g>
              <text x="406" y="82" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                אבא (חכמה)
              </text>
              <text x="234" y="82" textAnchor="middle" fill="#e0e7ff" fontSize="14" fontWeight="800">
                אמא (בינה)
              </text>
              <text x="435" y="148" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                מוחין דגדלות
              </text>
              <text x="406" y="222" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                ז״א (תפארת)
              </text>
              <text x="234" y="222" textAnchor="middle" fill="#ede9fe" fontSize="14" fontWeight="800">
                נוקבא (מלכות)
              </text>
              <text x="320" y="324" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="700">
                שפע ומ״ד אל עולמות בי״ע
              </text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                זיווג אבא ואמא מוליד מוחין לז״א ונוקבא, המזדווגים ומשפיעים לבי״ע
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 3 OT 2: THREE LINES MOCHIN ==================== */}
      {diagramId === 'p9-three-lines-mochin' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right Line: Chasadim */}
          <g opacity={activeStep >= 0 ? 1 : 0.2}>
            <rect x="445" y="64" width="96" height="218" rx="22" fill="rgba(250, 224, 155, 0.2)" stroke="#fae09b" strokeWidth="2.5" />
          </g>

          {/* Left Line: Chochma */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="99" y="64" width="96" height="218" rx="22" fill="rgba(124, 184, 232, 0.2)" stroke="#7cb8e8" strokeWidth="2.5" />
          </g>

          {/* Middle Line: Harmony */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="445" y1="173" x2="378" y2="173" stroke="#fae09b" strokeWidth="3" />
            <line x1="195" y1="173" x2="262" y2="173" stroke="#7cb8e8" strokeWidth="3" />
            <rect
              x="262"
              y="46"
              width="116"
              height="252"
              rx="26"
              fill="rgba(255, 246, 214, 0.24)"
              stroke="#fff6d6"
              strokeWidth="3"
              filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            />
          </g>

          {showLabels && (
            <g>
              <text x="493" y="166" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                קו ימין
              </text>
              <text x="493" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                אור חסדים
              </text>
              <text x="147" y="166" textAnchor="middle" fill="#93c5fd" fontSize="14" fontWeight="800">
                קו שמאל
              </text>
              <text x="147" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                אור חכמה
              </text>
              <text x="320" y="164" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                קו אמצעי
              </text>
              <text x="320" y="186" textAnchor="middle" fill="#fae09b" fontSize="12">
                חכמה בחסדים
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                המשכת מוחין דגדלות בשלושה קווים — יציבות שלמה בלי שבירה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 3 OT 3: ACHAP RETURN ==================== */}
      {diagramId === 'p9-achap-return' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Upper GE (Galgalta & Eynaim) */}
          <rect
            x="190"
            y="50"
            width="260"
            height="86"
            rx="18"
            fill="rgba(250, 224, 155, 0.22)"
            stroke="#fae09b"
            strokeWidth="2.5"
          />

          {/* Tzimtzum B boundary */}
          <line
            x1="130"
            y1="158"
            x2="510"
            y2="158"
            stroke="#f87171"
            strokeWidth="2.2"
            strokeDasharray="7 5"
            opacity={activeStep >= 2 ? 0.15 : 0.85}
            style={{ transition: 'opacity 0.5s ease' }}
          />

          {/* ACHAP moving up to rejoin GE */}
          <g
            transform={activeStep >= 2 ? 'translate(0, -48)' : 'translate(0, 0)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <rect
              x="190"
              y="186"
              width="260"
              height="74"
              rx="18"
              fill={activeStep >= 1 ? 'rgba(165, 180, 252, 0.28)' : 'rgba(148, 163, 184, 0.18)'}
              stroke={activeStep >= 1 ? '#a5b4fc' : '#94a3b8'}
              strokeWidth="2.5"
              filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            />
            {showLabels && (
              <text x="320" y="228" textAnchor="middle" fill="#e0e7ff" fontSize="14" fontWeight="800">
                כלי אח״פ (אוזן, חוטם, פה)
              </text>
            )}
          </g>

          {/* Lower partzuf attached & rising */}
          <g
            transform={activeStep >= 2 ? 'translate(0, -34)' : 'translate(0, 0)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <rect
              x="230"
              y="272"
              width="180"
              height="42"
              rx="14"
              fill="rgba(124, 184, 232, 0.22)"
              stroke="#7cb8e8"
              strokeWidth="2"
            />
            {showLabels && (
              <text x="320" y="298" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                התחתון עולה עמם
              </text>
            )}
          </g>

          {showLabels && (
            <g>
              <text x="320" y="98" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                גלגלתא ועיניים (ג״ע — השפעה)
              </text>
              {activeStep < 2 && (
                <text x="545" y="162" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="700">
                  גבול צמצום ב׳
                </text>
              )}
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הורדת אח״פ למדרגתם — השלמת עשר הספירות ועליית התחתון בגדלות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 4 OT 1: SPIRITUAL CYCLES ==================== */}
      {diagramId === 'p9-spiritual-cycles' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* 6 Weekdays ascending arc */}
          {[
            { d: 'א׳', x: 520, y: 265 },
            { d: 'ב׳', x: 455, y: 235 },
            { d: 'ג׳', x: 390, y: 205 },
            { d: 'ד׳', x: 325, y: 175 },
            { d: 'ה׳', x: 260, y: 145 },
            { d: 'ו׳', x: 195, y: 115 },
          ].map((item) => (
            <g key={item.d}>
              <circle
                cx={item.x}
                cy={item.y}
                r="20"
                fill="rgba(124, 184, 232, 0.22)"
                stroke="#7cb8e8"
                strokeWidth="2.2"
              />
              {showLabels && (
                <text x={item.x} y={item.y + 5} textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="800">
                  {item.d}
                </text>
              )}
            </g>
          ))}

          {/* Connecting line */}
          <line x1="505" y1="258" x2="210" y2="122" stroke="#7cb8e8" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.7" />

          {/* Shabbat Summit */}
          <g
            opacity={activeStep >= 1 ? 1 : 0.25}
            filter={activeStep >= 1 ? 'url(#softGlow)' : undefined}
            style={{ transition: 'opacity 0.5s ease' }}
          >
            <circle cx="115" cy="84" r="40" fill="rgba(250, 224, 155, 0.3)" stroke="#fae09b" strokeWidth="3" />
          </g>

          {/* Descending MAD glow for new week */}
          <g opacity={activeStep >= 2 ? 1 : 0.12} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 122 128 Q 220 275 495 275" fill="none" stroke="#fae09b" strokeWidth="3.5" strokeDasharray="6 5" />
            <polygon points="502,275 488,267 488,283" fill="#fae09b" />
          </g>

          {showLabels && (
            <g>
              <text x="115" y="81" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                שבת
              </text>
              <text x="115" y="99" textAnchor="middle" fill="#fae09b" fontSize="11">
                מ״ד ומוחין
              </text>
              <text x="415" y="135" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">
                ששת ימי החול — עליית מ״ן ובירורים
              </text>
              <text x="275" y="294" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                הארת מ״ד ושלום לשבוע חדש
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מחזוריות הזמנים הרוחניים — פעימת הלב של מ״ן (חול) ומ״ד (שבת ומועד)
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 4 OT 2: BIYA ATZILUT CHAIN ==================== */}
      {diagramId === 'p9-biya-atzilut-chain' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* 4 linked rings horizontally */}
          {[
            { name: 'אצילות', x: 525, c: '#fae09b' },
            { name: 'בריאה', x: 388, c: '#a5b4fc' },
            { name: 'יצירה', x: 252, c: '#7cb8e8' },
            { name: 'עשייה', x: 115, c: '#94a3b8' },
          ].map((ring) => (
            <g key={ring.name}>
              <circle
                cx={ring.x}
                cy="178"
                r="56"
                fill="rgba(255,255,255,0.06)"
                stroke={ring.c}
                strokeWidth="3"
                filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
              />
              {showLabels && (
                <text x={ring.x} y="183" textAnchor="middle" fill={ring.c} fontSize="14.5" fontWeight="800">
                  {ring.name}
                </text>
              )}
            </g>
          ))}

          {/* Top wave: MAN from Asiya -> Atzilut */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 115 112 Q 320 42 520 112" fill="none" stroke="#7cb8e8" strokeWidth="3.5" />
            <polygon points="526,115 510,115 517,102" fill="#7cb8e8" />
          </g>

          {/* Bottom wave: MAD from Atzilut -> Asiya */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 525 244 Q 320 314 120 244" fill="none" stroke="#fae09b" strokeWidth="4" filter="url(#softGlow)" />
            <polygon points="114,241 130,241 123,254" fill="#fae09b" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="64" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="800">
                גל מ״ן עולה מעשייה עד אצילות
              </text>
              <text x="320" y="302" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="800">
                שפע מ״ד חוזר ומאיר את כל השרשרת
              </text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                אחדות העולמות — כל פעולה קטנה למטה מניעה את כל השרשרת כאחת
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P9 CH 4 OT 3: GATEWAY PART 10 ==================== */}
      {diagramId === 'p9-gateway-part10' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Foundation: Part 9 (Abba/Ima & ZON) */}
          <rect
            x="140"
            y="246"
            width="360"
            height="62"
            rx="18"
            fill="rgba(124, 184, 232, 0.2)"
            stroke="#7cb8e8"
            strokeWidth="2.4"
          />

          {/* Ascending Gateway Arch */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <path
              d="M 215 246 L 215 162 A 105 105 0 0 1 425 162 L 425 246"
              fill="rgba(250, 224, 155, 0.1)"
              stroke="#fae09b"
              strokeWidth="3"
            />
            <line x1="320" y1="244" x2="320" y2="128" stroke="url(#kavBeam)" strokeWidth="4.5" />
          </g>

          {/* Crown of Part 10: Atik & Arich Anpin */}
          <g
            opacity={activeStep >= 2 ? 1 : 0.2}
            filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            style={{ transition: 'opacity 0.6s ease' }}
          >
            <ellipse cx="320" cy="82" rx="145" ry="38" fill="rgba(255, 246, 214, 0.28)" stroke="#fff6d6" strokeWidth="3" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="78" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                חלק י׳ — עתיק יומין ואריך אנפין
              </text>
              <text x="320" y="98" textAnchor="middle" fill="#fae09b" fontSize="11.5">
                שורש הכתר וי״ג מידות הרחמים
              </text>
              <text x="320" y="182" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="700">
                שער העלייה אל הכתר
              </text>
              <text x="320" y="274" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                חלק ט׳ — מ״ן, רפ״ח ניצוצות וזיווגי או״א וזו״ן
              </text>
              <text x="320" y="294" textAnchor="middle" fill="#94a3b8" fontSize="11.5">
                הבסיס הפעיל של עולם האצילות
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                ממנוע הזיווגים של חלק ט׳ אל שורש הכתר והרחמים בחלק י׳
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
