import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part5DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part5Diagrams: React.FC<Part5DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P5 CH 1 OT 1: FIVE PARTZUFIM AK ==================== */}
      {diagramId === 'p5-five-partzufim-ak' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'גלגלתא', sub: 'יחידה', x: 545, h: 245, c: '#fff6d6', min: 0 },
            { name: 'ע״ב', sub: 'חיה', x: 432, h: 205, c: '#fae09b', min: 0 },
            { name: 'ס״ג', sub: 'נשמה', x: 320, h: 165, c: '#a5b4fc', min: 1 },
            { name: 'מ״ה', sub: 'רוח', x: 208, h: 125, c: '#7cb8e8', min: 2 },
            { name: 'ב״ן', sub: 'נפש', x: 95, h: 90, c: '#94a3b8', min: 2 },
          ].map((p) => {
            const y = 305 - p.h;
            return (
              <g key={p.name} opacity={activeStep >= p.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
                <rect x={p.x - 42} y={y} width="84" height={p.h} rx="14" fill="rgba(255,255,255,0.06)" stroke={p.c} strokeWidth="2.4" />
                {showLabels && (
                  <g>
                    <text x={p.x} y={y + 26} textAnchor="middle" fill={p.c} fontSize="14" fontWeight="800">{p.name}</text>
                    <text x={p.x} y={y + 46} textAnchor="middle" fill="#cbd5e1" fontSize="11">{p.sub}</text>
                  </g>
                )}
              </g>
            );
          })}
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חמשת פרצופי אדם קדמון — סולם שלם להנגשת האור מיחידה ועד נפש
            </text>
          )}
        </g>
      )}

      {/* ==================== P5 CH 1 OT 2: HALBASHA CHAIN ==================== */}
      {diagramId === 'p5-halbasha-chain' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="405" y="42" width="120" height="255" rx="18" fill="rgba(255, 248, 220, 0.18)" stroke="#fff6d6" strokeWidth="2.4" />
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="260" y="96" width="120" height="201" rx="18" fill="rgba(244, 197, 83, 0.18)" stroke="#fae09b" strokeWidth="2.4" />
          </g>
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="115" y="150" width="120" height="147" rx="18" fill="rgba(111, 178, 247, 0.18)" stroke="#7cb8e8" strokeWidth="2.4" />
          </g>
          {showLabels && (
            <g>
              <text x="465" y="76" textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">גלגלתא</text>
              <text x="320" y="130" textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">ע״ב (מפה ומטה)</text>
              <text x="175" y="184" textAnchor="middle" fill="#cde5ff" fontSize="13.5" fontWeight="800">ס״ג (מפה ומטה)</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הלבשה מדורגת: כל פרצוף חדש מתחיל מגוף העליון ומעביר את האור הלאה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 1 OT 3: STEPPED ATTENUATION ==================== */}
      {diagramId === 'p5-stepped-attenuation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'גלגלתא — עוצמת המקור', y: 36, op: 0.9, c: '#fff6d6', min: 0 },
            { name: 'ע״ב — ריכוך א׳', y: 96, op: 0.72, c: '#fae09b', min: 1 },
            { name: 'ס״ג — ריכוך ב׳ (רחמים)', y: 156, op: 0.56, c: '#a5b4fc', min: 1 },
            { name: 'מ״ה — ריכוך ג׳', y: 216, op: 0.42, c: '#7cb8e8', min: 2 },
            { name: 'ב״ן — אור עדין ונגיש', y: 276, op: 0.3, c: '#94a3b8', min: 2 },
          ].map((r) => (
            <g key={r.name} opacity={activeStep >= r.min ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x="110" y={r.y} width="420" height="46" rx="14" fill={`rgba(244, 197, 83, ${r.op * 0.35})`} stroke={r.c} strokeWidth="2" />
              {showLabels && (
                <text x="320" y={r.y + 28} textAnchor="middle" fill="#f3f6fc" fontSize="13.5" fontWeight="700">{r.name}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חמישה שנאים של אהבה: ריכוך הדרגתי המאפשר לנבראים לקלוט את האור בבטחה
            </text>
          )}
        </g>
      )}

      {/* ==================== P5 CH 1 OT 4: PARTZUF ROLES ==================== */}
      {diagramId === 'p5-partzuf-roles' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="425" y="76" width="160" height="196" rx="20" fill="rgba(255, 248, 220, 0.16)" stroke="#fff6d6" strokeWidth="2.2" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="240" y="58" width="160" height="232" rx="20" fill="rgba(165, 180, 252, 0.2)" stroke="#a5b4fc" strokeWidth="2.6" filter="url(#softGlow)" />
          </g>
          <g opacity={activeStep >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="55" y="76" width="160" height="196" rx="20" fill="rgba(111, 178, 247, 0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
          </g>
          {showLabels && (
            <g>
              <text x="505" y="158" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">גלגלתא וע״ב</text>
              <text x="505" y="184" textAnchor="middle" fill="#fae09b" fontSize="12">כתר וחכמה</text>
              <text x="320" y="158" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">פרצוף ס״ג</text>
              <text x="320" y="184" textAnchor="middle" fill="#c7d2fe" fontSize="12">גשר הבינה והרחמים</text>
              <text x="135" y="158" textAnchor="middle" fill="#e6f2ff" fontSize="14.5" fontWeight="800">מ״ה וב״ן</text>
              <text x="135" y="184" textAnchor="middle" fill="#cde5ff" fontSize="12">הכנת העולמות</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                לכל פרצוף תפקיד מוגדר — ופרצוף ס״ג הוא המפתח לירידה מתחת לטבור!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 2 OT 1: SAG BINA UNIQUENESS ==================== */}
      {diagramId === 'p5-sag-bina-uniqueness' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <line x1="40" y1="186" x2="600" y2="186" stroke="#ff9e8a" strokeWidth="3" strokeDasharray="10 6" />
          <circle cx="320" cy="108" r="54" fill="rgba(165, 180, 252, 0.25)" stroke="#c7d2fe" strokeWidth="2.8" filter="url(#softGlow)" />
          {activeStep >= 2 && (
            <g className="svg-fade-in">
              <line x1="320" y1="164" x2="320" y2="285" stroke="#fae09b" strokeWidth="5" filter="url(#softGlow)" />
              <polygon points="320,296 310,278 330,278" fill="#fae09b" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="320" y="105" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800">פרצוף ס״ג</text>
              <text x="320" y="125" textAnchor="middle" fill="#c7d2fe" fontSize="11.5">חפץ חסד (בינה)</text>
              <rect x="445" y="172" width="145" height="28" rx="14" fill="#0b1124" stroke="#ff9e8a" strokeWidth="1.4" />
              <text x="517" y="191" textAnchor="middle" fill="#ffc4b8" fontSize="12" fontWeight="700">קו הטבור</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בזכות אור החסדים הטהור, ס״ג הוא הראשון שרשאי לעבור את קו הטבור!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 2 OT 2: NEKUDOT DESAG DESCENT ==================== */}
      {diagramId === 'p5-nekudot-desag-descent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <line x1="40" y1="145" x2="600" y2="145" stroke="#fae09b" strokeWidth="2.8" strokeDasharray="9 5" />
          {[190, 320, 450].map((x, idx) => (
            <g key={x}>
              <line
                x1={x}
                y1="62"
                x2={x}
                y2={activeStep === 0 ? 128 : 265}
                stroke="#c7d2fe"
                strokeWidth="4"
                strokeDasharray="6 4"
                filter="url(#softGlow)"
                style={{ transition: 'y2 0.7s ease' }}
              />
              {activeStep >= 2 && (
                <circle
                  cx={x}
                  cy="275"
                  r="14"
                  fill="#fae09b"
                  filter="url(#strongGlow)"
                  className="svg-pulse-slow"
                  style={{ animationDelay: `${idx * 0.25}s` }}
                />
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="42" textAnchor="middle" fill="#c7d2fe" fontSize="14.5" fontWeight="800">נקודות דס״ג (אור חסדים צרוף)</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                נקודות דס״ג חוצות את הטבור ומאירות לראשונה במרחב התחתון של גלגלתא!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 2 OT 3: BINA MEETS MALCHUT ==================== */}
      {diagramId === 'p5-bina-meets-malchut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle
            cx={activeStep >= 1 ? 360 : 445}
            cy="182"
            r="72"
            fill="rgba(165, 180, 252, 0.24)"
            stroke="#c7d2fe"
            strokeWidth="2.8"
            style={{ transition: 'cx 0.7s ease' }}
          />
          <circle
            cx={activeStep >= 1 ? 280 : 195}
            cy="182"
            r="72"
            fill="rgba(244, 197, 83, 0.22)"
            stroke="#fae09b"
            strokeWidth="2.8"
            style={{ transition: 'cx 0.7s ease' }}
          />
          {activeStep >= 2 && (
            <circle cx="320" cy="182" r="24" fill="#ffffff" opacity="0.72" filter="url(#strongGlow)" className="svg-fade-in" />
          )}
          {showLabels && (
            <g>
              <text x={activeStep >= 1 ? 395 : 445} y="186" textAnchor="middle" fill="#e0e7ff" fontSize="13.5" fontWeight="800" style={{ transition: 'x 0.7s ease' }}>בינה (רחמים)</text>
              <text x={activeStep >= 1 ? 245 : 195} y="186" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800" style={{ transition: 'x 0.7s ease' }}>מלכות (דין)</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                המפגש ההיסטורי: שיתוף מידת הרחמים בדין מאפשר את קיום העולם!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 2 OT 4: BELOW TABUR AWAKENING ==================== */}
      {diagramId === 'p5-below-tabur-awakening' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <line x1="40" y1="138" x2="600" y2="138" stroke="#fae09b" strokeWidth="2.2" strokeDasharray="8 6" />
          {[180, 270, 360, 460].map((x, idx) => (
            <g key={x}>
              <circle
                cx={x}
                cy={activeStep >= 2 ? 175 : 275}
                r="16"
                fill={activeStep >= 1 ? 'rgba(244, 197, 83, 0.32)' : 'rgba(148, 163, 184, 0.16)'}
                stroke={activeStep >= 1 ? '#fae09b' : '#64748b'}
                strokeWidth="2.2"
                filter={activeStep >= 1 ? 'url(#softGlow)' : undefined}
                style={{ transition: 'cy 0.7s ease', transitionDelay: `${idx * 0.08}s` }}
              />
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="78" textAnchor="middle" fill="#c7d2fe" fontSize="14.5" fontWeight="800">מקום הבינה (יעד העלייה)</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                קרן הרחמים של ס״ג מעירה את הכלים התחתונים ומתחילה את העלייה לצמצום ב׳!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 3 OT 1: RACHAMIM IN DIN ==================== */}
      {diagramId === 'p5-rachamim-in-din' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="110" y="88" width="420" height="185" rx="26" fill="rgba(255,255,255,0.04)" stroke={activeStep >= 1 ? '#fae09b' : '#ff9e8a'} strokeWidth="2.8" />
          <path d="M 160 225 L 260 185 L 360 145 L 470 110" fill="none" stroke="#fae09b" strokeWidth="4.5" strokeDasharray={activeStep >= 1 ? undefined : '6 6'} filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="54" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                {activeStep === 0 ? 'דין לבדו: ״הכל או כלום״' : 'שיתוף רחמים בדין: סולם הדרגתי וסלחני'}
              </text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מידת הרחמים פותחת מסלול צמיחה מדורג שמאפשר גם למתחילים להצליח!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 3 OT 2: TZIMTZUM B PREP ==================== */}
      {diagramId === 'p5-tzimtzum-b-prep' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="190" y="48" width="260" height="252" rx="24" fill="rgba(111, 178, 247, 0.1)" stroke="#7cb8e8" strokeWidth="2.4" />
          {/* Rising boundary line from bottom (288) to middle/Bina (172) */}
          <line
            x1="150"
            y1={activeStep === 0 ? 286 : 174}
            x2="490"
            y2={activeStep === 0 ? 286 : 174}
            stroke="#fae09b"
            strokeWidth="4.5"
            filter="url(#softGlow)"
            style={{ transition: 'y1 0.7s ease, y2 0.7s ease' }}
          />
          {showLabels && (
            <g>
              <text x="320" y="114" textAnchor="middle" fill="#fff8de" fontSize="14" fontWeight="800">כלי השפעה (מרחב בטוח לקטנות)</text>
              <text x="320" y="246" textAnchor="middle" fill="#94a3b8" fontSize="13">כלי קבלה מוגנים עד שיתחזקו</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הכנת צמצום ב׳: המלכות עולה למקום הבינה ומציבה קו הגנה חדש
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 3 OT 3: MA AND BON ==================== */}
      {diagramId === 'p5-ma-and-bon' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="445" cy="182" r="72" fill="rgba(244, 197, 83, 0.26)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="195" cy="182" r="72" fill="rgba(111, 178, 247, 0.22)" stroke="#7cb8e8" strokeWidth="2.8" />
          </g>
          {activeStep >= 2 && (
            <line x1="270" y1="182" x2="370" y2="182" stroke="#fff6d6" strokeWidth="4.5" filter="url(#softGlow)" className="svg-fade-in" />
          )}
          {showLabels && (
            <g>
              <text x="445" y="176" textAnchor="middle" fill="#fff8de" fontSize="15.5" fontWeight="800">פרצוף מ״ה</text>
              <text x="445" y="198" textAnchor="middle" fill="#fae09b" fontSize="11.5">גימטריה אדם (אור מתקן)</text>
              <text x="195" y="176" textAnchor="middle" fill="#e6f2ff" fontSize="15.5" fontWeight="800">פרצוף ב״ן</text>
              <text x="195" y="198" textAnchor="middle" fill="#cde5ff" fontSize="11.5">שורש הכלים</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שותפות מ״ה וב״ן: האור החדש המתקן + שורש הכלים התחתונים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 3 OT 4: NEW VS OLD WORLD ==================== */}
      {diagramId === 'p5-new-vs-old-world' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="75" y="106" width="190" height="145" rx="20" fill="rgba(148, 163, 184, 0.14)" stroke="#94a3b8" strokeWidth="2.2" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="375" y="106" width="190" height="145" rx="20" fill="rgba(244, 197, 83, 0.22)" stroke="#fae09b" strokeWidth="2.6" filter="url(#softGlow)" />
          </g>
          {activeStep >= 2 && (
            <path d="M 268 178 L 370 178" stroke="#4ade80" strokeWidth="4.5" filter="url(#softGlow)" className="svg-fade-in" />
          )}
          {showLabels && (
            <g>
              <text x="170" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="14.5" fontWeight="800">העולם הישן (ב״ן)</text>
              <text x="170" y="196" textAnchor="middle" fill="#94a3b8" fontSize="11.5">שורש עולם הנקודים</text>
              <text x="470" y="172" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">העולם החדש (מ״ה)</text>
              <text x="470" y="196" textAnchor="middle" fill="#fae09b" fontSize="11.5">אור התיקון והאצילות</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                התרופה קדמה למכה: אור מ״ה החדש הוכן מראש כדי לתקן את השבירה!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 4 OT 1: AK FULL MAP ==================== */}
      {diagramId === 'p5-ak-full-map' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'חלק א׳', sub: 'צמצום וקו', x: 545, min: 0 },
            { name: 'חלק ב׳', sub: 'עיגולים ויושר', x: 432, min: 0 },
            { name: 'חלק ג׳', sub: 'פנימי ומקיף', x: 320, min: 1 },
            { name: 'חלק ד׳', sub: 'טנת״א', x: 208, min: 1 },
            { name: 'חלק ה׳', sub: 'פרצופי א״ק', x: 95, min: 2 },
          ].map((p) => (
            <g key={p.name} opacity={activeStep >= p.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x={p.x - 46} y="138" width="92" height="92" rx="18" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2.2" />
              {showLabels && (
                <g>
                  <text x={p.x} y="176" textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">{p.name}</text>
                  <text x={p.x} y="198" textAnchor="middle" fill="#cde5ff" fontSize="11">{p.sub}</text>
                </g>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <rect x="175" y="34" width="290" height="30" rx="15" fill="rgba(74, 222, 128, 0.16)" stroke="rgba(74, 222, 128, 0.5)" />
              <text x="320" y="54" textAnchor="middle" fill="#bbf7d0" fontSize="13.5" fontWeight="800">שער א׳ (עולם אדם קדמון) — הושלם!</text>
              <text x="320" y="342" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                כל 5 חלקי היסוד מחוברים למפה אחת ברורה ומוכנה להמשך הספר
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 4 OT 2: FIVE NAMES UNITY ==================== */}
      {diagramId === 'p5-five-names-unity' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="150" y="24" width="340" height="46" rx="18" fill="url(#einSofGlow)" opacity="0.92" filter="url(#softGlow)" />
          {[520, 420, 320, 220, 120].map((x, idx) => (
            <g key={x} opacity={activeStep >= 1 || idx === 0 ? 1 : 0.28} style={{ transition: 'opacity 0.5s ease' }}>
              <line x1={x} y1="72" x2={x} y2="178" stroke="#fae09b" strokeWidth="2.8" />
              <circle cx={x} cy="212" r="34" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2.2" />
              {showLabels && (
                <text x={x} y="217" textAnchor="middle" fill="#fff8de" fontSize="13" fontWeight="800">
                  {['גלגלתא', 'ע״ב', 'ס״ג', 'מ״ה', 'ב״ן'][idx]}
                </text>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="52" textAnchor="middle" fill="#3a2104" fontSize="14.5" fontWeight="800">אור אחד פשוט ואוהב</text>
              <text x="320" y="342" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                חמישה לבושים ושמות לאותה מנגינת אחדות אחת
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P5 CH 4 OT 3: GATEWAY PART 6 ==================== */}
      {diagramId === 'p5-gateway-part6' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="320" cy="186" r="130" fill="none" stroke="#fae09b" strokeWidth="3.2" strokeDasharray="10 6" className="svg-pulse-slow" />
          <circle cx="320" cy="186" r="84" fill="rgba(74, 222, 128, 0.16)" stroke="#4ade80" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="182" textAnchor="middle" fill="#bbf7d0" fontSize="15.5" fontWeight="800">שער א״ק הושלם!</text>
              <text x="320" y="204" textAnchor="middle" fill="#fae09b" fontSize="12">חלקים א׳–ה׳</text>
              <rect x="170" y="22" width="300" height="30" rx="15" fill="rgba(244, 197, 83, 0.18)" stroke="#fae09b" />
              <text x="320" y="42" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="700">
                השער הפתוח אל חלק ו׳ (צמצום ב׳ ונקודים)
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                צעד אחד נוסף (חלק ו׳) משלים את הרצף המלא מחלק א׳ ועד חלק ז׳!
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
