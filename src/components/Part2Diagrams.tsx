import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part2DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part2Diagrams: React.FC<Part2DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P2 CH 1 OT 1: CIRCLES FIRST ==================== */}
      {diagramId === 'p2-circles-first' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
          <circle cx="320" cy="190" r="138" fill="url(#chalalVoid)" stroke="#fff4cc" strokeWidth="3" />
          {[116, 92, 68, 44, 20].map((r, i) => (
            <circle
              key={r}
              cx="320"
              cy="190"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? '#fae09b' : '#7cb8e8'}
              strokeWidth={activeStep >= 1 ? 2 : 1.4}
              strokeOpacity="0.82"
            />
          ))}
          {activeStep >= 2 && (
            <line
              x1="320"
              y1="54"
              x2="320"
              y2="296"
              stroke="url(#kavBeam)"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#softGlow)"
              className="svg-fade-in"
            />
          )}
          {showLabels && (
            <g>
              <rect x="195" y="14" width="250" height="28" rx="14" fill="rgba(26, 18, 6, 0.82)" />
              <text x="320" y="32" textAnchor="middle" fill="#fff4d2" fontSize="12.5" fontWeight="700">
                {activeStep < 2 ? 'תחילה נוצרים העיגולים בשווה' : 'ועל בסיסם נבנה ציר היושר'}
              </text>
              <text x="320" y="362" textAnchor="middle" fill="#2d1a04" fontSize="13" fontWeight="700">
                תשתית השוויון (עיגולים) תמיד קודמת לסולם הבחירה (יושר)
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 1 OT 2: AK CIRCLES & LINE ==================== */}
      {diagramId === 'p2-ak-circles-line' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[136, 110, 84, 58].map((r, i) => (
            <circle
              key={r}
              cx="320"
              cy="190"
              r={r}
              fill="none"
              stroke="#fae09b"
              strokeWidth="1.8"
              strokeOpacity={0.55 - i * 0.08}
            />
          ))}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="275" y="64" width="90" height="252" rx="22" fill="rgba(111, 178, 247, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" filter="url(#softGlow)" />
            <line x1="320" y1="74" x2="320" y2="304" stroke="url(#kavBeam)" strokeWidth="4" />
          </g>
          {showLabels && (
            <g>
              <text x="320" y="114" textAnchor="middle" fill="#fff8de" fontSize="13" fontWeight="800">ראש</text>
              <text x="320" y="194" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="800">תוך</text>
              <text x="320" y="274" textAnchor="middle" fill="#ffd9c2" fontSize="13" fontWeight="800">סוף</text>
              <text x="515" y="194" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">עיגולים מבחוץ</text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                אדם קדמון מאחד את מעטפת העיגולים עם עמוד היושר הפנימי
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 1 OT 3: NATURE VS CHOICE ==================== */}
      {diagramId === 'p2-nature-vs-choice' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="470" cy="185" r="95" fill="rgba(244, 197, 83, 0.1)" stroke="#fae09b" strokeWidth="2.4" />
          <circle cx="470" cy="185" r="62" fill="none" stroke="#fae09b" strokeWidth="1.6" strokeDasharray="5 5" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            {[265, 220, 175, 130, 85].map((y, idx) => (
              <rect key={y} x={95 + idx * 14} y={y} width="120" height="28" rx="10" fill="rgba(111, 178, 247, 0.18)" stroke="#7cb8e8" strokeWidth="1.8" />
            ))}
          </g>
          {showLabels && (
            <g>
              <text x="470" y="182" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">הנהגת הטבע</text>
              <text x="470" y="202" textAnchor="middle" fill="#fae09b" fontSize="11.5">עיגולים — שווה לכולם</text>
              <text x="175" y="62" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">הנהגת הבחירה (יושר)</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                השמש זורחת בשווה לכולם (עיגולים) — פתיחת החלון תלויה בבחירה (יושר)
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 1 OT 4: NESTED SPHERES ==================== */}
      {diagramId === 'p2-nested-spheres' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
          <circle cx="320" cy="188" r="142" fill="url(#chalalVoid)" stroke="#fff4cc" strokeWidth="3" />
          {[130, 108, 86, 64, 42, 20].map((r, i) => (
            <circle
              key={r}
              cx="320"
              cy="188"
              r={r}
              fill={i === 5 ? 'rgba(244, 197, 83, 0.35)' : 'none'}
              stroke={i === 0 ? '#fff6d6' : i === 5 ? '#f4c553' : '#7cb8e8'}
              strokeWidth={i === 0 || i === 5 ? 2.5 : 1.5}
              opacity={activeStep === 0 && i > 0 ? 0.22 : 0.9}
              style={{ transition: 'opacity 0.5s ease' }}
            />
          ))}
          {showLabels && (
            <g>
              <text x="320" y="74" textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="800">כתר (חיצוני — קרוב לאין סוף)</text>
              <text x="320" y="192" textAnchor="middle" fill="#fff8de" fontSize="11" fontWeight="800">מלכות</text>
              <text x="320" y="362" textAnchor="middle" fill="#2d1a04" fontSize="13" fontWeight="700">
                מבחוץ פנימה: כתר ← חכמה ← בינה ← חסד... ← מלכות במרכז
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 2 OT 1: KETER GAP ==================== */}
      {diagramId === 'p2-keter-gap' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#outerEinSof)" />
          <circle cx="320" cy="188" r="142" fill="url(#chalalVoid)" stroke="#fff6d6" strokeWidth="3" />
          {/* Highlighted subtle gap ring between 142 and 122 */}
          <circle
            cx="320"
            cy="188"
            r="132"
            fill="none"
            stroke="#ff9e8a"
            strokeWidth={activeStep >= 1 ? 4 : 1.5}
            strokeDasharray="6 5"
            className="svg-pulse-slow"
          />
          <circle cx="320" cy="188" r="118" fill="rgba(111, 178, 247, 0.1)" stroke="#fae09b" strokeWidth="2.4" />
          {activeStep >= 2 && (
            <g opacity="0.7" className="svg-fade-in">
              <circle cx="320" cy="188" r="88" fill="none" stroke="#7cb8e8" strokeWidth="1.5" />
              <circle cx="320" cy="188" r="58" fill="none" stroke="#7cb8e8" strokeWidth="1.5" />
            </g>
          )}
          {showLabels && (
            <g>
              <rect x="195" y="16" width="250" height="28" rx="14" fill="rgba(26, 18, 6, 0.84)" />
              <text x="320" y="35" textAnchor="middle" fill="#ffc4b8" fontSize="12.5" fontWeight="700">
                הרווח הדק שבין אין סוף לעיגול הכתר
              </text>
              <text x="320" y="192" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">עיגול הכתר והעולמות</text>
              <text x="320" y="362" textAnchor="middle" fill="#2d1a04" fontSize="13" fontWeight="700">
                הגבול הדק שומר שהכתר והעולמות לא יתבטלו בתוך האין סוף
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 2 OT 2: TEN CIRCLE LEVELS ==================== */}
      {diagramId === 'p2-ten-circle-levels' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'כתר — רצון זך ועדין', r: 138, color: '#fff6d6', min: 0 },
            { name: 'חכמה ובינה', r: 106, color: '#fae09b', min: 0 },
            { name: 'חסד עד יסוד (עביות גדלה)', r: 74, color: '#7cb8e8', min: 1 },
            { name: 'מלכות — רצון שלם', r: 38, color: '#f4c553', min: 2 },
          ].map((ring) => (
            <circle
              key={ring.name}
              cx="320"
              cy="185"
              r={ring.r}
              fill={ring.r === 38 ? 'rgba(244, 197, 83, 0.25)' : 'none'}
              stroke={ring.color}
              strokeWidth="2.4"
              opacity={activeStep >= ring.min ? 0.92 : 0.2}
              style={{ transition: 'opacity 0.5s ease' }}
            />
          ))}
          {showLabels && (
            <g>
              <text x="320" y="66" textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="700">כתר (הכי זך)</text>
              <text x="320" y="128" textAnchor="middle" fill="#cde5ff" fontSize="11.5" fontWeight="600">עומק הרצון גדל פנימה</text>
              <text x="320" y="189" textAnchor="middle" fill="#fff8de" fontSize="12" fontWeight="800">מלכות</text>
              <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                כל צעד פנימה מעמיק את הרצון לקבל — מכתר הזך אל המלכות השלמה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 2 OT 3: NARANCHAI LIGHTS ==================== */}
      {diagramId === 'p2-naranchai-lights' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'נפש', sub: 'שלווה וקיום', x: 545, h: 75, color: '#94a3b8', min: 0 },
            { name: 'רוח', sub: 'תנועה ורגש', x: 432, h: 120, color: '#7cb8e8', min: 0 },
            { name: 'נשמה', sub: 'הבנה והשפעה', x: 320, h: 165, color: '#a5b4fc', min: 1 },
            { name: 'חיה', sub: 'חכמה וחיים', x: 208, h: 210, color: '#f4c553', min: 2 },
            { name: 'יחידה', sub: 'אחדות שלמה', x: 95, h: 255, color: '#fff6d6', min: 2 },
          ].map((bar) => {
            const lit = activeStep >= bar.min;
            const y = 305 - bar.h;
            return (
              <g key={bar.name} opacity={lit ? 1 : 0.22} style={{ transition: 'opacity 0.55s ease' }}>
                <rect x={bar.x - 42} y={y} width="84" height={bar.h} rx="14" fill="rgba(255,255,255,0.06)" stroke={bar.color} strokeWidth="2.4" />
                {showLabels && (
                  <g>
                    <text x={bar.x} y={y + 26} textAnchor="middle" fill={bar.color} fontSize="14.5" fontWeight="800">{bar.name}</text>
                    <text x={bar.x} y={y + 46} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">{bar.sub}</text>
                  </g>
                )}
              </g>
            );
          })}
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              נרנח״י: חמש מדרגות האור — מנפש עדינה ועד יחידה מאוחדת
            </text>
          )}
        </g>
      )}

      {/* ==================== P2 CH 2 OT 4: KLI TO LIGHT FIT ==================== */}
      {diagramId === 'p2-kli-to-light-fit' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { kli: 'כלי כתר', light: 'אור יחידה', y: 46 },
            { kli: 'כלי חכמה', light: 'אור חיה', y: 102 },
            { kli: 'כלי בינה', light: 'אור נשמה', y: 158 },
            { kli: 'כלי זעיר אנפין', light: 'אור רוח', y: 214 },
            { kli: 'כלי מלכות', light: 'אור נפש', y: 270 },
          ].map((row) => (
            <g key={row.kli}>
              <rect x="360" y={row.y} width="175" height="42" rx="12" fill="rgba(111, 178, 247, 0.14)" stroke="#7cb8e8" strokeWidth="1.8" />
              <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
                <rect x="105" y={row.y} width="175" height="42" rx="12" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="1.8" />
              </g>
              {activeStep >= 2 && (
                <line x1="280" y1={row.y + 21} x2="360" y2={row.y + 21} stroke="#fae09b" strokeWidth="2.2" strokeDasharray="4 3" />
              )}
              {showLabels && (
                <g>
                  <text x="447" y={row.y + 26} textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">{row.kli}</text>
                  <text x="192" y={row.y + 26} textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="700">{row.light}</text>
                </g>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              במצב השלם: התאמה מדויקת בין 5 הכלים ל-5 האורות (נרנח״י)
            </text>
          )}
        </g>
      )}

      {/* ==================== P2 CH 3 OT 1: YOSHER INSIDE IGULIM ==================== */}
      {diagramId === 'p2-yosher-inside-igulim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[132, 102, 72, 42].map((r) => (
            <circle key={r} cx="320" cy="186" r={r} fill="none" stroke="#fae09b" strokeWidth="1.7" strokeOpacity="0.6" />
          ))}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="288" y="64" width="64" height="244" rx="18" fill="rgba(111, 178, 247, 0.2)" stroke="#7cb8e8" strokeWidth="2.4" filter="url(#softGlow)" />
            {[96, 146, 196, 246, 286].map((y) => (
              <circle key={y} cx="320" cy={y} r="7" fill="#fff6d6" />
            ))}
          </g>
          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ספירות היושר מתלבשות במרכז העיגולים ומסנכרנות את המערכת כולה
            </text>
          )}
        </g>
      )}

      {/* ==================== P2 CH 3 OT 2: INVERSE RELATION ==================== */}
      {diagramId === 'p2-inverse-relation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { kli: 'כתר', y: 54, light: activeStep === 0 ? 'אור נפש' : activeStep === 1 ? 'אור נשמה' : 'אור יחידה', show: true },
            { kli: 'חכמה', y: 112, light: activeStep === 1 ? 'אור רוח' : 'אור חיה', show: activeStep >= 1 },
            { kli: 'בינה', y: 170, light: activeStep === 1 ? 'אור נפש' : 'אור נשמה', show: activeStep >= 1 },
            { kli: 'ז״א', y: 228, light: 'אור רוח', show: activeStep >= 2 },
            { kli: 'מלכות', y: 286, light: 'אור נפש', show: activeStep >= 2 },
          ].map((row) => (
            <g key={row.kli} opacity={row.show ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x="170" y={row.y} width="300" height="44" rx="12" fill="rgba(244, 197, 83, 0.14)" stroke="#fae09b" strokeWidth="2" />
              {showLabels && (
                <text x="320" y={row.y + 27} textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="700">
                  כלי {row.kli}  ←  {row.show ? row.light : 'טרם נבנה'}
                </text>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="362" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
              ערך הפוך: מתחילים מ״נפש״ בכתר — ורק כשנוספים כלים נכנסת ״יחידה״ למעלה!
            </text>
          )}
        </g>
      )}

      {/* ==================== P2 CH 3 OT 3: MASACH MEASUREMENT ==================== */}
      {diagramId === 'p2-masach-measurement' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Masach horizontal barrier */}
          <rect x="170" y="255" width="300" height="16" rx="8" fill="#fae09b" filter="url(#softGlow)" />
          {/* Downward Or Yashar */}
          <line x1="365" y1="36" x2="365" y2="246" stroke="url(#kavBeam)" strokeWidth="5" />
          <polygon points="365,254 356,238 374,238" fill="#fae09b" />
          {/* Upward Or Chozer */}
          {activeStep >= 1 && (
            <g className="svg-fade-in">
              <line
                x1="275"
                y1="252"
                x2="275"
                y2={activeStep >= 2 ? 56 : 148}
                stroke="#7cb8e8"
                strokeWidth="5"
                filter="url(#softGlow)"
                style={{ transition: 'y2 0.7s ease' }}
              />
              <polygon
                points={activeStep >= 2 ? '275,44 266,60 284,60' : '275,136 266,152 284,152'}
                fill="#cde5ff"
              />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="455" y="148" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="700">אור ישר (יורד)</text>
              <text x="180" y="148" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">אור חוזר (עולה)</text>
              <text x="320" y="295" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">המסך (מודד את גובה הקומה)</text>
              <text x="320" y="352" textAnchor="middle" fill="#cbd5e1" fontSize="12.5" fontWeight="600">
                ככל שכוח המסך והאור החוזר גבוהים יותר — מתלבשת קומת אור עליונה יותר
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 3 OT 4: ROSH TOCH SOF AK ==================== */}
      {diagramId === 'p2-rosh-toch-sof-ak' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="210" y="34" width="220" height="74" rx="18" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2.4" />
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="190" y="132" width="260" height="96" rx="18" fill="rgba(111, 178, 247, 0.18)" stroke="#7cb8e8" strokeWidth="2.4" />
          </g>
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="210" y="252" width="220" height="74" rx="18" fill="rgba(251, 146, 60, 0.14)" stroke="#f59e6b" strokeWidth="2.2" strokeDasharray="6 4" />
          </g>
          {showLabels && (
            <g>
              <text x="320" y="68" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">ראש א״ק (עד הפה)</text>
              <text x="320" y="90" textAnchor="middle" fill="#fae09b" fontSize="11.5">חישוב ומסך ראשוני</text>
              <text x="320" y="176" textAnchor="middle" fill="#e6f2ff" fontSize="14.5" fontWeight="800">תוך א״ק (מפה עד טבור)</text>
              <text x="320" y="198" textAnchor="middle" fill="#cde5ff" fontSize="11.5">קבלת האור הפנימי בכוונה טהורה</text>
              <text x="320" y="286" textAnchor="middle" fill="#ffd9c2" fontSize="14.5" fontWeight="800">סוף א״ק (מטבור ולמטה)</text>
              <text x="320" y="308" textAnchor="middle" fill="#f5b895" fontSize="11.5">גבול עצירה ושמירה</text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 4 OT 1: WATER IN COLORED GLASS ==================== */}
      {diagramId === 'p2-water-colored-glass' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Pure uniform light above */}
          <rect x="140" y="22" width="360" height="44" rx="18" fill="url(#einSofGlow)" opacity="0.92" filter="url(#softGlow)" />
          {/* 3 colored glass vessels */}
          {[
            { name: 'חסד', x: 470, fill: 'rgba(255, 248, 220, 0.25)', stroke: '#fff6d6' },
            { name: 'תפארת', x: 320, fill: 'rgba(111, 178, 247, 0.24)', stroke: '#7cb8e8' },
            { name: 'גבורה', x: 170, fill: 'rgba(248, 113, 113, 0.22)', stroke: '#f87171' },
          ].map((v) => (
            <g key={v.name} opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
              <line x1={v.x} y1="68" x2={v.x} y2="165" stroke="#ffffff" strokeWidth="3.5" opacity="0.85" />
              <rect x={v.x - 48} y="165" width="96" height="122" rx="18" fill={v.fill} stroke={v.stroke} strokeWidth="2.8" />
              {showLabels && (
                <text x={v.x} y="232" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800">{v.name}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="49" textAnchor="middle" fill="#3a2104" fontSize="14.5" fontWeight="800">אור אחד פשוט וצלול (ללא שינוי)</text>
              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                המים צלולים ואחידים — רק צבע כלי הזכוכית יוצר את הגוונים השונים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 4 OT 2: THREE LINES ROOT ==================== */}
      {diagramId === 'p2-three-lines-root' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <g opacity={activeStep >= 0 ? 1 : 0.25}>
            <rect x="425" y="64" width="115" height="225" rx="18" fill="rgba(244, 197, 83, 0.14)" stroke="#f4c553" strokeWidth="2.2" />
          </g>
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="100" y="64" width="115" height="225" rx="18" fill="rgba(111, 178, 247, 0.14)" stroke="#6fb2f7" strokeWidth="2.2" />
          </g>
          <g opacity={activeStep >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="260" y="46" width="120" height="260" rx="20" fill="rgba(255, 248, 220, 0.2)" stroke="#ffffff" strokeWidth="2.6" filter="url(#softGlow)" />
          </g>
          {showLabels && (
            <g>
              <text x="482" y="135" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">קו ימין</text>
              <text x="482" y="160" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">חכמה • חסד • נצח</text>
              <text x="157" y="135" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">קו שמאל</text>
              <text x="157" y="160" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">בינה • גבורה • הוד</text>
              <text x="320" y="135" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800">קו אמצעי</text>
              <text x="320" y="160" textAnchor="middle" fill="#fae09b" fontSize="11.5">כתר • תפארת • יסוד</text>
              <text x="320" y="180" textAnchor="middle" fill="#fae09b" fontSize="11.5">מלכות</text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                ימין (נתינה) + שמאל (גבול) + אמצע (איזון) = המבנה השלם של היושר
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P2 CH 4 OT 3: GATEWAY PART 3 ==================== */}
      {diagramId === 'p2-gateway-part3' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="320" cy="186" r="134" fill="none" stroke="#fae09b" strokeWidth="3" strokeDasharray="10 6" className="svg-pulse-slow" />
          <circle cx="320" cy="186" r="90" fill="rgba(244, 197, 83, 0.24)" stroke="#ffffff" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="178" textAnchor="middle" fill="#fff8de" fontSize="16" fontWeight="800">אור פנימי</text>
              <text x="320" y="202" textAnchor="middle" fill="#fae09b" fontSize="12">בתוך הכלים</text>
              <rect x="180" y="22" width="280" height="30" rx="15" fill="rgba(74, 222, 128, 0.16)" stroke="rgba(74, 222, 128, 0.5)" />
              <text x="320" y="42" textAnchor="middle" fill="#bbf7d0" fontSize="13" fontWeight="700">
                סיום חלק ב׳ — השער אל חלק ג׳!
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מוכנים להכיר את פעולת אור פנימי ואור מקיף בחלק ג׳
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
