import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part4DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part4Diagrams: React.FC<Part4DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P4 CH 1 OT 1: AKUDIM ONE KLI ==================== */}
      {diagramId === 'p4-akudim-one-kli' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="320" cy="186" r="126" fill="rgba(111, 178, 247, 0.14)" stroke="#fae09b" strokeWidth="3.2" filter="url(#softGlow)" />
          {activeStep >= 1 && (
            <g className="svg-fade-in">
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const cx = 320 + Math.cos(rad) * 74;
                const cy = 186 + Math.sin(rad) * 74;
                return (
                  <circle
                    key={deg}
                    cx={cx}
                    cy={cy}
                    r="11"
                    fill="#fae09b"
                    filter="url(#softGlow)"
                    className="svg-pulse-slow"
                    style={{ animationDelay: `${idx * 0.15}s` }}
                  />
                );
              })}
            </g>
          )}
          {showLabels && (
            <g>
              <text x="320" y="182" textAnchor="middle" fill="#fff8de" fontSize="15.5" fontWeight="800">כלי אחד (עקודים)</text>
              <text x="320" y="204" textAnchor="middle" fill="#cde5ff" fontSize="12">10 אורות קשורים יחד</text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                עולם העקודים: עשר ספירות מאוחדות בתוך כלי כללי אחד
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 1 OT 2: PEH DE AK ==================== */}
      {diagramId === 'p4-peh-de-ak' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="200" y="26" width="240" height="74" rx="22" fill="rgba(255, 248, 220, 0.2)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          <rect x="250" y="104" width="140" height="24" rx="12" fill="#fae09b" filter="url(#softGlow)" />
          {activeStep >= 2 && (
            <polygon points="292,130 348,130 390,312 250,312" fill="url(#kavBeam)" opacity="0.65" filter="url(#softGlow)" className="svg-fade-in" />
          )}
          {showLabels && (
            <g>
              <text x="320" y="68" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">ראש א״ק (מחשבה וחישוב)</text>
              <text x="320" y="120" textAnchor="middle" fill="#161004" fontSize="11.5" fontWeight="800">פה דא״ק (המסך)</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שער הפה מוציא את אורות העקודים מהתכנון אל הגילוי והפעולה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 1 OT 3: HITPASHTUT 1 ==================== */}
      {diagramId === 'p4-hitpashtut-1' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="210" y="64" width="220" height="236" rx="24" fill="rgba(111, 178, 247, 0.1)" stroke="#7cb8e8" strokeWidth="2.4" />
          <rect
            x="222"
            y="74"
            width="196"
            height={activeStep === 0 ? 64 : activeStep === 1 ? 148 : 216}
            rx="16"
            fill="url(#einSofGlow)"
            opacity="0.72"
            filter="url(#softGlow)"
            style={{ transition: 'height 0.7s ease' }}
          />
          {showLabels && (
            <g>
              <text x="320" y="42" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">התפשטות א׳ — אורות הטעמים</text>
              <text x="320" y="185" textAnchor="middle" fill="#3a2104" fontSize="15" fontWeight="800">טעמים</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הביקור הראשון של האור מעניק לכלי טעם מתוק וראשוני של השפע
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 1 OT 4: HISTALKUT 1 ==================== */}
      {diagramId === 'p4-histalkut-1' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="210" y="94" width="220" height="206" rx="24" fill="rgba(111, 178, 247, 0.12)" stroke="#fae09b" strokeWidth={activeStep >= 1 ? 3.5 : 2} filter="url(#softGlow)" />
          <line x1="320" y1="260" x2="320" y2={activeStep === 0 ? 150 : 34} stroke="url(#kavBeam)" strokeWidth="6" style={{ transition: 'y2 0.7s ease' }} />
          <polygon points={activeStep === 0 ? '320,140 310,158 330,158' : '320,24 310,42 330,42'} fill="#fff6d6" />
          {showLabels && (
            <g>
              <text x="320" y="206" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                {activeStep >= 1 ? 'כלי מוגדר נבנה מן הגעגוע!' : 'האור מתחיל להסתלק למעלה'}
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הסתלקות א׳ (נקודות): דווקא הגעגוע לאור שעזב בונה את הכלי האמיתי!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 2 OT 1: TAAMIM ==================== */}
      {diagramId === 'p4-taamim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[115, 175, 235].map((y, i) => (
            <path
              key={y}
              d={`M 80 ${y} Q 200 ${y - 36} 320 ${y} T 560 ${y}`}
              fill="none"
              stroke="#fae09b"
              strokeWidth={4 - i * 0.6}
              opacity={activeStep >= 1 || i === 0 ? 0.9 : 0.25}
              filter="url(#softGlow)"
            />
          ))}
          {showLabels && (
            <g>
              <rect x="215" y="28" width="210" height="30" rx="15" fill="rgba(244, 197, 83, 0.18)" stroke="#fae09b" />
              <text x="320" y="48" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">בחינה א׳: טעמים</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                טעמים = אור ההתפשטות המלא, המנגינה והרגש החי של המערכת
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 2 OT 2: NEKUDOT ==================== */}
      {diagramId === 'p4-nekudot' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <line x1="120" y1="185" x2="520" y2="185" stroke="#7cb8e8" strokeWidth="2.2" strokeDasharray="6 6" />
          {[500, 410, 320, 230, 140].map((x, i) => (
            <g key={x} opacity={activeStep >= 1 || i < 2 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
              <circle cx={x} cy="185" r="22" fill="rgba(111, 178, 247, 0.2)" stroke="#9ed0f7" strokeWidth="2.4" filter="url(#softGlow)" />
              <circle cx={x} cy="185" r="7" fill="#fff6d6" />
            </g>
          ))}
          {showLabels && (
            <g>
              <rect x="215" y="28" width="210" height="30" rx="15" fill="rgba(111, 178, 247, 0.18)" stroke="#7cb8e8" />
              <text x="320" y="48" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">בחינה ב׳: נקודות</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                נקודות = אורות ההסתלקות המעניקים דיוק, ניקוד והבחנה לכל מדרגה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 2 OT 3: TAGIN ==================== */}
      {diagramId === 'p4-tagin' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Vessel / Letter below */}
          <rect x="240" y="180" width="160" height="110" rx="20" fill="rgba(111, 178, 247, 0.16)" stroke="#7cb8e8" strokeWidth="2.5" />
          {/* Three delicate glowing Tagin crowns hovering above */}
          {activeStep >= 1 && (
            <g className="svg-fade-in" stroke="#fae09b" strokeWidth="3.2" filter="url(#softGlow)">
              <line x1="275" y1="168" x2="265" y2="112" />
              <circle cx="265" cy="108" r="6" fill="#fff6d6" />
              <line x1="320" y1="168" x2="320" y2="96" />
              <circle cx="320" cy="92" r="7" fill="#fff6d6" />
              <line x1="365" y1="168" x2="375" y2="112" />
              <circle cx="375" cy="108" r="6" fill="#fff6d6" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="320" y="52" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">תגין — כתרי הרשימו של הטעמים</text>
              <text x="320" y="240" textAnchor="middle" fill="#cde5ff" fontSize="14.5" fontWeight="800">הכלי (אות)</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                התגין מרחפים מעל הכלים ככתר זיכרון עדין מהאור הגדול שהיה בהם
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 2 OT 4: OTIYOT FROM ABSENCE ==================== */}
      {diagramId === 'p4-otiyot-from-absence' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="150" y="88" width="340" height="196" rx="22" fill="rgba(255, 248, 220, 0.08)" stroke="#fae09b" strokeWidth="2.4" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            {['א', 'ב', 'ג', 'ד'].map((l, i) => (
              <g key={l}>
                <rect x={410 - i * 76} y="142" width="58" height="88" rx="14" fill="rgba(244, 197, 83, 0.22)" stroke="#fff6d6" strokeWidth="2.2" />
                <text x={439 - i * 76} y="196" textAnchor="middle" fill="#fff8de" fontSize="28" fontWeight="800">{l}</text>
              </g>
            ))}
          </g>
          {showLabels && (
            <g>
              <text x="320" y="54" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">אותיות = הכלים הנותנים צורה וגבול לאור</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בלי אותיות (גבולות) הדף הלבן שותק — הכלים הם שמאפשרים לקרוא את האור!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 3 OT 1: MATI VELO MATI ==================== */}
      {diagramId === 'p4-mati-velo-mati' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="465" cy="185" r="66" fill="url(#einSofGlow)" opacity="0.88" filter="url(#softGlow)" />
          <circle
            cx={activeStep === 1 ? 165 : 235}
            cy="185"
            r="62"
            fill="rgba(111, 178, 247, 0.22)"
            stroke="#9ed0f7"
            strokeWidth="2.8"
            style={{ transition: 'cx 0.7s ease' }}
          />
          <line
            x1="395"
            y1="185"
            x2={activeStep === 1 ? 235 : 302}
            y2="185"
            stroke="#fae09b"
            strokeWidth="4"
            strokeDasharray="7 5"
            style={{ transition: 'x2 0.7s ease' }}
          />
          {showLabels && (
            <g>
              <text x="465" y="190" textAnchor="middle" fill="#3a2104" fontSize="15" fontWeight="800">אור</text>
              <text x={activeStep === 1 ? 165 : 235} y="190" textAnchor="middle" fill="#e6f2ff" fontSize="14.5" fontWeight="800" style={{ transition: 'x 0.7s ease' }}>כלי</text>
              <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                {activeStep === 0 ? '״מטי״ — נגיעה והארה' : activeStep === 1 ? '״לא מטי״ — התרחקות וגעגוע' : 'פעימת ״מטי ולא מטי״ מחשלת את הכלי'}
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הקצב העדין של נגיעה והתרחקות מכשיר את הכלי להחזיק אור קבוע
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 3 OT 2: HITPASHTUT 2 ==================== */}
      {diagramId === 'p4-hitpashtut-2' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[450, 320, 190].map((x) => (
            <g key={x}>
              <rect x={x - 48} y="128" width="96" height="156" rx="20" fill={activeStep >= 1 ? 'rgba(244, 197, 83, 0.34)' : 'rgba(111, 178, 247, 0.12)'} stroke="#fae09b" strokeWidth="2.8" filter={activeStep >= 2 ? 'url(#softGlow)' : undefined} style={{ transition: 'fill 0.6s ease' }} />
              {activeStep >= 1 && <line x1={x} y1="42" x2={x} y2="128" stroke="url(#kavBeam)" strokeWidth="4.5" />}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="36" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">התפשטות ב׳ — חזרת האור לכלים המוכנים</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בביקור השני הכלים כבר בשלים ומחזיקים את האור ביציבות ובעומק!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 3 OT 3: TEN KELIM BORN ==================== */}
      {diagramId === 'p4-ten-kelim-born' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="110" y="88" width="420" height="195" rx="28" fill="rgba(111, 178, 247, 0.1)" stroke="#fae09b" strokeWidth="2.6" />
          {activeStep >= 1 && (
            <g className="svg-fade-in">
              {[0, 1, 2, 3, 4].map((col) => (
                <g key={col}>
                  <rect x={130 + col * 78} y="108" width="64" height="70" rx="12" fill="rgba(244, 197, 83, 0.18)" stroke="#fae09b" strokeWidth="1.8" />
                  <rect x={130 + col * 78} y="192" width="64" height="70" rx="12" fill="rgba(111, 178, 247, 0.18)" stroke="#7cb8e8" strokeWidth="1.8" />
                </g>
              ))}
            </g>
          )}
          {showLabels && (
            <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מתוך כלי העקודים האחד נרשמות ומתגלות עשר המדרגות של עשרת הכלים
            </text>
          )}
        </g>
      )}

      {/* ==================== P4 CH 3 OT 4: VESSEL READINESS ==================== */}
      {diagramId === 'p4-vessel-readiness' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="445" cy="175" r="64" fill="rgba(244, 197, 83, 0.28)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
          <circle cx="195" cy="175" r="64" fill="rgba(129, 140, 248, 0.22)" stroke="#a5b4fc" strokeWidth="2.8" />
          <path d="M 380 140 Q 320 96 260 140" fill="none" stroke="#fae09b" strokeWidth="3" />
          <path d="M 260 210 Q 320 254 380 210" fill="none" stroke="#a5b4fc" strokeWidth="3" />
          {showLabels && (
            <g>
              <text x="445" y="172" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">התפשטות</text>
              <text x="445" y="192" textAnchor="middle" fill="#fae09b" fontSize="11.5">יום של אור</text>
              <text x="195" y="172" textAnchor="middle" fill="#e6eefc" fontSize="14.5" fontWeight="800">הסתלקות</text>
              <text x="195" y="192" textAnchor="middle" fill="#c7d2fe" fontSize="11.5">לילה של הבשלה</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                כמו פרי שזקוק גם לשמש וגם לטל הלילה — שניהם יחד מבשילים את הכלי!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P4 CH 4 OT 1: TORAH SCROLL TANTA ==================== */}
      {diagramId === 'p4-torah-scroll-tanta' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'טעמים — המנגינה והאור החי', y: 42, c: '#fff6d6', min: 2 },
            { name: 'תגין — כתרי הרשימו והזיכרון', y: 112, c: '#fae09b', min: 1 },
            { name: 'נקודות — הניקוד והדיוק', y: 182, c: '#9ed0f7', min: 1 },
            { name: 'אותיות — הכלים הכתובים על הקלף', y: 252, c: '#a5b4fc', min: 0 },
          ].map((layer) => (
            <g key={layer.name} opacity={activeStep >= layer.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x="110" y={layer.y} width="420" height="54" rx="14" fill="rgba(255,255,255,0.06)" stroke={layer.c} strokeWidth="2.2" />
              {showLabels && (
                <text x="320" y={layer.y + 32} textAnchor="middle" fill={layer.c} fontSize="14" fontWeight="800">{layer.name}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              על הקלף כתובים הכלים והתגין — והקורא מפיח בהם את הנקודות והטעמים!
            </text>
          )}
        </g>
      )}

      {/* ==================== P4 CH 4 OT 2: AKUDIM SUMMARY ==================== */}
      {diagramId === 'p4-akudim-summary' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: '1. כלי אחד', x: 545, min: 0 },
            { name: '2. טעמים', x: 432, min: 0 },
            { name: '3. הסתלקות', x: 320, min: 1 },
            { name: '4. מטי/לא מטי', x: 208, min: 1 },
            { name: '5. התפשטות ב׳', x: 95, min: 2 },
          ].map((s) => (
            <g key={s.name} opacity={activeStep >= s.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x={s.x - 48} y="152" width="96" height="66" rx="16" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2" />
              {showLabels && (
                <text x={s.x} y="190" textAnchor="middle" fill="#fff8de" fontSize="11.5" fontWeight="700">{s.name}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="340" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חמש תחנות חלק ד׳: כלי אחד ← טעמים ← הסתלקות ← מטי ולא מטי ← התפשטות ב׳
            </text>
          )}
        </g>
      )}

      {/* ==================== P4 CH 4 OT 3: GATEWAY PART 5 ==================== */}
      {diagramId === 'p4-gateway-part5' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="320" cy="186" r="128" fill="none" stroke="#fae09b" strokeWidth="3.2" strokeDasharray="10 6" className="svg-pulse-slow" />
          <circle cx="320" cy="186" r="84" fill="rgba(244, 197, 83, 0.24)" stroke="#ffffff" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="182" textAnchor="middle" fill="#fff8de" fontSize="15.5" fontWeight="800">עולם העקודים</text>
              <text x="320" y="204" textAnchor="middle" fill="#fae09b" fontSize="12">טנת״א הושלמו!</text>
              <rect x="175" y="22" width="290" height="30" rx="15" fill="rgba(74, 222, 128, 0.16)" stroke="rgba(74, 222, 128, 0.5)" />
              <text x="320" y="42" textAnchor="middle" fill="#bbf7d0" fontSize="13" fontWeight="700">
                סיום חלק ד׳ — השער פתוח אל חלק ה׳!
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הכלים מוכנים להמשך מסע פרצופי אדם קדמון בחלק ה׳
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
