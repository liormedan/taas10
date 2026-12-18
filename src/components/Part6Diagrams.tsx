import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part6DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part6Diagrams: React.FC<Part6DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P6 CH 1 OT 1: TZIMTZUM BET ASCENT ==================== */}
      {diagramId === 'p6-tzimtzum-bet-ascent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer frame of the 5-level vessel */}
          <rect x="190" y="34" width="260" height="270" rx="18" fill="rgba(255,255,255,0.04)" stroke="#475569" strokeWidth="1.8" />
          {[
            { name: 'כתר (גלגלתא)', y: 54, c: '#fff6d6' },
            { name: 'חכמה (עיניים)', y: 104, c: '#fae09b' },
            { name: 'בינה — מקום העלייה', y: 158, c: '#a5b4fc' },
            { name: 'זעיר אנפין (חוטם)', y: 214, c: '#7cb8e8' },
            { name: 'מלכות (פה — צמצום א׳)', y: 268, c: '#94a3b8' },
          ].map((lvl) => (
            <g key={lvl.name}>
              <rect x="215" y={lvl.y - 14} width="210" height="34" rx="8" fill="rgba(255,255,255,0.05)" stroke={lvl.c} strokeWidth="1.3" opacity="0.7" />
              {showLabels && (
                <text x="320" y={lvl.y + 8} textAnchor="middle" fill={lvl.c} fontSize="12.5" fontWeight="700">
                  {lvl.name}
                </text>
              )}
            </g>
          ))}

          {/* Ascending arrow from Malchut to Bina */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 485 270 Q 525 215 485 158" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeDasharray="6 4" />
            <polygon points="485,150 478,164 492,164" fill="#f59e0b" />
            {showLabels && (
              <text x="548" y="218" textAnchor="middle" fill="#fcd34d" fontSize="12.5" fontWeight="800">
                עליית המלכות
              </text>
            )}
          </g>

          {/* New Siyum line at Nekvei Einayim */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="150" y1="140" x2="490" y2="140" stroke="#f4c553" strokeWidth="3.5" filter="url(#softGlow)" />
            {showLabels && (
              <text x="95" y="144" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">
                צמצום ב׳
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              צמצום ב׳: עליית נקודת הסיום (המלכות) אל הבינה — נקבי העיניים
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 1 OT 2: RACHAMIM IN DIN ==================== */}
      {diagramId === 'p6-rachamim-in-din' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Bina (Rachamim) orb */}
          <circle
            cx={activeStep >= 1 ? 290 : 210}
            cy="170"
            r="78"
            fill="rgba(124, 184, 232, 0.22)"
            stroke="#7cb8e8"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'cx 0.6s ease' }}
          />
          {/* Malchut (Din) orb */}
          <circle
            cx={activeStep >= 1 ? 350 : 430}
            cy="170"
            r="78"
            fill="rgba(244, 197, 83, 0.2)"
            stroke="#f4c553"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'cx 0.6s ease' }}
          />

          {/* Merged sweetening aura */}
          <g opacity={activeStep >= 2 ? 1 : 0} style={{ transition: 'opacity 0.6s ease' }}>
            <ellipse cx="320" cy="170" rx="135" ry="96" fill="none" stroke="#fff6d6" strokeWidth="2.4" strokeDasharray="8 5" />
            <circle cx="320" cy="170" r="28" fill="rgba(255, 246, 214, 0.35)" stroke="#fff6d6" strokeWidth="2" />
          </g>

          {showLabels && (
            <g>
              <text x={activeStep >= 1 ? 245 : 210} y="164" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                בינה
              </text>
              <text x={activeStep >= 1 ? 245 : 210} y="184" textAnchor="middle" fill="#93c5fd" fontSize="11.5">
                מידת הרחמים
              </text>
              <text x={activeStep >= 1 ? 395 : 430} y="164" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800">
                מלכות
              </text>
              <text x={activeStep >= 1 ? 395 : 430} y="184" textAnchor="middle" fill="#fcd34d" fontSize="11.5">
                מידת הדין
              </text>
              {activeStep >= 2 && (
                <text x="320" y="294" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">
                  המתקת הדין ברחמים — העולם יכול להתקיים!
                </text>
              )}
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שיתוף מידת הרחמים בדין: איזון בין גבול ואמת לחמלה והדרגה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P6 CH 1 OT 3: NEKVEI EINAYIM NEW SIYUM ==================== */}
      {diagramId === 'p6-nekvei-einayim-new-siyum' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top Einayim aperture */}
          <ellipse cx="320" cy="64" rx="76" ry="26" fill="rgba(250, 224, 155, 0.16)" stroke="#fae09b" strokeWidth="2.4" filter="url(#softGlow)" />
          <circle cx="294" cy="64" r="10" fill="#fff6d6" />
          <circle cx="346" cy="64" r="10" fill="#fff6d6" />
          {showLabels && (
            <text x="320" y="30" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
              נקבי העיניים — המסך והזיווג החדש
            </text>
          )}

          {/* Softened beam going down */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <polygon points="294,74 346,74 440,152 200,152" fill="url(#kavBeam)" opacity="0.28" />
            <line x1="320" y1="74" x2="320" y2="152" stroke="#fae09b" strokeWidth="2.5" strokeDasharray="5 4" />
          </g>

          {/* 4 prepared floors of ABI"A */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { name: 'מקום עולם האצילות', y: 158, c: '#fde68a' },
              { name: 'מקום עולם הבריאה', y: 202, c: '#a5b4fc' },
              { name: 'מקום עולם היצירה', y: 246, c: '#7cb8e8' },
              { name: 'מקום עולם העשייה', y: 290, c: '#94a3b8' },
            ].map((w) => (
              <g key={w.name}>
                <rect x="170" y={w.y} width="300" height="34" rx="9" fill="rgba(255,255,255,0.05)" stroke={w.c} strokeWidth="1.6" />
                {showLabels && (
                  <text x="320" y={w.y + 22} textAnchor="middle" fill={w.c} fontSize="12.5" fontWeight="700">
                    {w.name}
                  </text>
                )}
              </g>
            ))}
          </g>

          {showLabels && (
            <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              האור המדוד מנקבי העיניים מכין את מקום ארבעת העולמות אבי״ע
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 2 OT 1: PARSA BOUNDARY ==================== */}
      {diagramId === 'p6-parsa-boundary' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Upper region (above Parsa) */}
          <rect
            x="110"
            y="42"
            width="420"
            height="122"
            rx="16"
            fill={activeStep >= 2 ? 'rgba(250, 224, 155, 0.14)' : 'rgba(255,255,255,0.04)'}
            stroke="#fae09b"
            strokeWidth="2"
            style={{ transition: 'fill 0.5s ease' }}
          />
          {/* Lower region (below Parsa) */}
          <rect
            x="110"
            y="196"
            width="420"
            height="122"
            rx="16"
            fill={activeStep >= 2 ? 'rgba(111, 178, 247, 0.12)' : 'rgba(255,255,255,0.04)'}
            stroke="#7cb8e8"
            strokeWidth="2"
            style={{ transition: 'fill 0.5s ease' }}
          />

          {/* The Parsa barrier line */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="84" y="172" width="472" height="16" rx="8" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="2.6" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="184" textAnchor="middle" fill="#fff6d6" fontSize="11.5" fontWeight="800">
                גבול הפרסא — מחיצה מגינה
              </text>
            )}
          </g>

          {showLabels && (
            <g>
              <text x="320" y="96" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800">
                מעל הפרסא — אזור ההשפעה (אצילות)
              </text>
              <text x="320" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                כלי נתינה טהורים ואור חסדים בטוח
              </text>
              <text x="320" y="250" textAnchor="middle" fill="#93c5fd" fontSize="15" fontWeight="800">
                מתחת לפרסא — אזור כלי הקבלה (בי״ע)
              </text>
              <text x="320" y="276" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                שמורים מפני אור גדול מדי עד זמן התיקון
              </text>
              <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הפרסא: מחיצה חכמה המגינה על הכלים מפני קבלה שאינה מתוקנת
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P6 CH 2 OT 2: GEI VS ACHAP ==================== */}
      {diagramId === 'p6-gei-vs-achap' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* GEI top half */}
          <g style={{ transform: activeStep >= 2 ? 'translateY(-10px)' : 'translateY(0px)', transition: 'transform 0.5s ease' }}>
            <rect x="170" y="50" width="300" height="96" rx="16" fill="rgba(250, 224, 155, 0.16)" stroke="#fae09b" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="320" y="82" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                  גע״י (גלגלתא ועיניים)
                </text>
                <text x="320" y="106" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontWeight="700">
                  כתר וחכמה — כלי ההשפעה
                </text>
                <text x="320" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                  נשארים פעילים ומוארים בקטנות
                </text>
              </g>
            )}
          </g>

          {/* Splitting boundary */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="120" y1="170" x2="520" y2="170" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8 5" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="162" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="800">
                גבול צמצום ב׳ (נקבי עיניים / פרסא)
              </text>
            )}
          </g>

          {/* ACHAP bottom half */}
          <g
            opacity={activeStep >= 2 ? 0.65 : 0.95}
            style={{ transform: activeStep >= 2 ? 'translateY(14px)' : 'translateY(0px)', transition: 'all 0.5s ease' }}
          >
            <rect x="170" y="186" width="300" height="110" rx="16" fill="rgba(148, 163, 184, 0.12)" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray={activeStep >= 2 ? '6 4' : 'none'} />
            {showLabels && (
              <g>
                <text x="320" y="218" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="800">
                  אח״פ (אוזן, חוטם ופה)
                </text>
                <text x="320" y="242" textAnchor="middle" fill="#93c5fd" fontSize="12.5" fontWeight="700">
                  בינה, ז״א ומלכות — כלי הקבלה
                </text>
                <text x="320" y="268" textAnchor="middle" fill="#94a3b8" fontSize="11.5">
                  ממתינים מתחת לגבול עד זמן הגדלות
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חלוקת כל מדרגה בקטנות: גע״י פועלים למעלה, אח״פ ממתינים למטה
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 2 OT 3: KATNUT PROTECTION ==================== */}
      {diagramId === 'p6-katnut-protection' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Strong light beam from top */}
          <rect x="295" y="22" width="50" height="86" rx="10" fill="url(#kavBeam)" opacity="0.85" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="54" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">
              אור רב
            </text>
          )}

          {/* Protective arc shield (Katnut) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 185 138 Q 320 90 455 138" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="138" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontWeight="800">
                מגן הקטנות — מסך ופרסא
              </text>
            )}
          </g>

          {/* Soft gentle light entering GEI vessel */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="148" x2="320" y2="196" stroke="#7cb8e8" strokeWidth="3.5" strokeDasharray="4 4" />
            <rect x="200" y="198" width="240" height="106" rx="20" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.6" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="320" y="236" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                  חצי מדרגה מוגן (גע״י)
                </text>
                <text x="320" y="264" textAnchor="middle" fill="#cde5ff" fontSize="12.5">
                  אור חסדים רגוע — ללא קבלה שאינה מתוקנת
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חכמת הקטנות: שמירה על כוונה נקייה ויציבות לפני קבלת אור חכמה
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 3 OT 1: MAKOM ABIYA MAP ==================== */}
      {diagramId === 'p6-makom-abiya-map' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Atzilut above Parsa */}
          <rect x="135" y="38" width="370" height="72" rx="14" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2.6" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="68" textAnchor="middle" fill="#fff6d6" fontSize="15.5" fontWeight="800">
                עולם האצילות (מעל הפרסא)
              </text>
              <text x="320" y="92" textAnchor="middle" fill="#fde68a" fontSize="12">
                אלוקות ואחדות — כלי ההשפעה הטהורה
              </text>
            </g>
          )}

          {/* Parsa Divider */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="95" y1="128" x2="545" y2="128" stroke="#f59e0b" strokeWidth="4" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="146" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="800">
                ─── קו הפרסא ───
              </text>
            )}
          </g>

          {/* BIYA below Parsa */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { name: 'עולם הבריאה (בינה)', y: 162, c: '#a5b4fc' },
              { name: 'עולם היצירה (זעיר אנפין)', y: 214, c: '#7cb8e8' },
              { name: 'עולם העשייה (מלכות)', y: 266, c: '#94a3b8' },
            ].map((w) => (
              <g key={w.name}>
                <rect x="155" y={w.y} width="330" height="42" rx="11" fill="rgba(255,255,255,0.05)" stroke={w.c} strokeWidth="2" />
                {showLabels && (
                  <text x="320" y={w.y + 26} textAnchor="middle" fill={w.c} fontSize="13.5" fontWeight="700">
                    {w.name}
                  </text>
                )}
              </g>
            ))}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מפת עולמות אבי״ע: אצילות מעל הפרסא, ובריאה-יצירה-עשייה מתחתיה
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 3 OT 2: BIRTH FROM EINAYIM ==================== */}
      {diagramId === 'p6-birth-from-einayim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* AK Head with Einayim */}
          <rect x="200" y="28" width="240" height="70" rx="18" fill="rgba(255, 246, 214, 0.12)" stroke="#fff6d6" strokeWidth="2.2" />
          <circle cx="285" cy="64" r="11" fill="#fde68a" filter="url(#softGlow)" />
          <circle cx="355" cy="64" r="11" fill="#fde68a" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="48" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="800">
              נקבי העיניים דא״ק
            </text>
          )}

          {/* Twin descending beams */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 285 76 L 235 190" stroke="#fae09b" strokeWidth="2.8" strokeDasharray="6 4" />
            <path d="M 355 76 L 405 190" stroke="#fae09b" strokeWidth="2.8" strokeDasharray="6 4" />
            <polygon points="285,76 355,76 415,190 225,190" fill="url(#kavBeam)" opacity="0.2" />
          </g>

          {/* Olam HaNekudim emerging as distinct points */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="150" y="190" width="340" height="120" rx="18" fill="rgba(165, 180, 252, 0.12)" stroke="#a5b4fc" strokeWidth="2.2" />
            {[210, 254, 298, 342, 386, 430].map((cx) => (
              <circle key={cx} cx={cx} cy="264" r="11" fill="rgba(250, 224, 155, 0.3)" stroke="#fae09b" strokeWidth="2" />
            ))}
            {showLabels && (
              <g>
                <text x="320" y="224" textAnchor="middle" fill="#e0e7ff" fontSize="14.5" fontWeight="800">
                  עולם הנקודים בקטנות (כלים נפרדים)
                </text>
                <text x="320" y="298" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                  מעל הפרסא — באור חסדים רגוע
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              הולדת עולם הנקודים: האורות יורדים מנקבי העיניים ובונים כלים נפרדים
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 3 OT 3: ROSH NEKUDIM KATNUT ==================== */}
      {diagramId === 'p6-rosh-nekudim-katnut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Triangle connecting Keter, Abba, Ima */}
          <polygon
            points="320,76 450,218 190,218"
            fill="rgba(250, 224, 155, 0.08)"
            stroke="#fae09b"
            strokeWidth="2.2"
            opacity={activeStep >= 2 ? 1 : 0.25}
            style={{ transition: 'opacity 0.5s ease' }}
          />

          {/* Keter */}
          <circle cx="320" cy="76" r="40" fill="rgba(255, 246, 214, 0.22)" stroke="#fff6d6" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="74" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                כתר
              </text>
              <text x="320" y="92" textAnchor="middle" fill="#fde68a" fontSize="10.5">
                מקור עליון
              </text>
            </g>
          )}

          {/* Abba (Right) & Ima (Left) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="450" cy="218" r="44" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2.6" />
            <circle cx="190" cy="218" r="44" fill="rgba(124, 184, 232, 0.2)" stroke="#7cb8e8" strokeWidth="2.6" />
            {showLabels && (
              <g>
                <text x="450" y="214" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800">
                  אבא (חכמה)
                </text>
                <text x="450" y="234" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  גע״י — השפעה
                </text>
                <text x="190" y="214" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                  אימא (בינה)
                </text>
                <text x="190" y="234" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  אור חסדים
                </text>
              </g>
            )}
          </g>

          {activeStep >= 2 && showLabels && (
            <text x="320" y="294" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">
              ראש הג״ר יציב ושלם — מצב אחור באחור מוגן בקטנות
            </text>
          )}

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ראש עולם הנקודים (ג״ר): כתר, אבא ואימא — העוגן היציב של המערכת
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 4 OT 1: SEVEN KINGS DOTS ==================== */}
      {diagramId === 'p6-seven-kings-dots' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'חסד', x: 548 },
            { name: 'גבורה', x: 472 },
            { name: 'תפארת', x: 396 },
            { name: 'נצח', x: 320 },
            { name: 'הוד', x: 244 },
            { name: 'יסוד', x: 168 },
            { name: 'מלכות', x: 92 },
          ].map((k, idx) => (
            <g key={k.name}>
              <circle
                cx={k.x}
                cy="168"
                r="26"
                fill="rgba(250, 224, 155, 0.16)"
                stroke={idx === 6 ? '#7cb8e8' : '#fae09b'}
                strokeWidth="2.4"
                filter="url(#softGlow)"
              />
              {showLabels && (
                <text x={k.x} y="173" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="800">
                  {k.name}
                </text>
              )}
            </g>
          ))}

          {/* Show separation gaps (no 3-line connection) */}
          <g opacity={activeStep >= 1 ? 1 : 0} style={{ transition: 'opacity 0.5s ease' }}>
            {[510, 434, 358, 282, 206, 130].map((gx) => (
              <line key={gx} x1={gx} y1="146" x2={gx} y2="190" stroke="#f87171" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.7" />
            ))}
            {showLabels && (
              <text x="320" y="102" textAnchor="middle" fill="#fca5a5" fontSize="13.5" fontWeight="800">
                נקודות נפרדות זו מזו — אין עדיין חיבור של שלושת הקווים
              </text>
            )}
          </g>

          {activeStep >= 2 && showLabels && (
            <text x="320" y="256" textAnchor="middle" fill="#cde5ff" fontSize="13.5" fontWeight="700">
              באור קטנות כל נקודה יציבה לבדה — אך לאור גדלות יידרש שיתוף הדדי
            </text>
          )}

          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              שבעת המלכים (ז״ת דנקודים): שבע נקודות בודדות לפני תיקון הקווים
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 4 OT 2: MAN AND GADLUT PREP ==================== */}
      {diagramId === 'p6-man-and-gadlut-prep' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Rosh at top */}
          <ellipse
            cx="320"
            cy="78"
            rx="150"
            ry="38"
            fill={activeStep >= 2 ? 'rgba(255, 246, 214, 0.24)' : 'rgba(255, 246, 214, 0.1)'}
            stroke="#fff6d6"
            strokeWidth="2.6"
            filter="url(#softGlow)"
            style={{ transition: 'fill 0.5s ease' }}
          />
          {showLabels && (
            <text x="320" y="83" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
              ראש הנקודים (אבא ואימא)
            </text>
          )}

          {/* Lower vessels with Reshimu */}
          <rect x="170" y="236" width="300" height="72" rx="16" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.2" />
          {showLabels && (
            <g>
              <text x="320" y="266" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                כלי הקטנות + רשימו של אח״פ
              </text>
              <text x="320" y="290" textAnchor="middle" fill="#94a3b8" fontSize="12">
                געגוע לשלמות ולתיקון המדרגה
              </text>
            </g>
          )}

          {/* Ascending MAN sparks */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            {[250, 320, 390].map((x) => (
              <g key={x}>
                <line x1={x} y1="232" x2={x} y2="128" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="6 4" />
                <polygon points={`${x},120 ${x - 6},134 ${x + 6},134`} fill="#f59e0b" />
              </g>
            ))}
            {showLabels && (
              <text x="320" y="182" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800">
                עליית מ״ן (בקשת גדלות)
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              השאיפה הטבעית לצמוח: עליית מ״ן מזמנת את אור הגדלות מן הראש
            </text>
          )}
        </g>
      )}

      {/* ==================== P6 CH 4 OT 3: GATEWAY PART 7 ==================== */}
      {diagramId === 'p6-gateway-part7' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Left card: Part 6 achievements */}
          <rect x="360" y="76" width="220" height="196" rx="18" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.2" />
          {showLabels && (
            <g>
              <text x="470" y="114" textAnchor="middle" fill="#cde5ff" fontSize="14.5" fontWeight="800">
                חלק ו׳ — הושלם
              </text>
              <text x="470" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="12.5">
                צמצום ב׳ והמתקת הדין
              </text>
              <text x="470" y="178" textAnchor="middle" fill="#e2e8f0" fontSize="12.5">
                גבול הפרסא וגע״י / אח״פ
              </text>
              <text x="470" y="208" textAnchor="middle" fill="#e2e8f0" fontSize="12.5">
                מקום אבי״ע והנקודים בקטנות
              </text>
              <text x="470" y="238" textAnchor="middle" fill="#93c5fd" fontSize="12">
                שבעת המלכים כנקודות
              </text>
            </g>
          )}

          {/* Golden gateway arrow (RTL: right to left) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="348" y1="174" x2="292" y2="174" stroke="#f59e0b" strokeWidth="4" filter="url(#softGlow)" />
            <polygon points="282,174 298,165 298,183" fill="#f59e0b" />
          </g>

          {/* Right/destination card (left side in RTL): Part 7 */}
          <g opacity={activeStep >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="60" y="76" width="212" height="196" rx="18" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2.6" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="166" y="114" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">
                  השער לחלק ז׳
                </text>
                <text x="166" y="148" textAnchor="middle" fill="#fde68a" fontSize="12.5">
                  ירידת אור הגדלות
                </text>
                <text x="166" y="178" textAnchor="middle" fill="#fde68a" fontSize="12.5">
                  שבירת הכלים (ז״ת)
                </text>
                <text x="166" y="208" textAnchor="middle" fill="#fde68a" fontSize="12.5">
                  רפ״ח ניצוצות בבי״ע
                </text>
                <text x="166" y="238" textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="700">
                  לידת עולם התיקון!
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מחלק ו׳ לחלק ז׳: מן הבמה של הקטנות אל המבחן הגדול של השבירה והתיקון
            </text>
          )}
        </g>
      )}
    </>
  );
};
