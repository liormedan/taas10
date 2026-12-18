import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part7ExtraDiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part7ExtraDiagrams: React.FC<Part7ExtraDiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== CH 2 OT 1: GAR VS ZAT ==================== */}
      {diagramId === 'p7-gar-vs-zat' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

          {/* Upper GAR Triangle */}
          <g>
            <polygon
              points="320,42 238,118 402,118"
              fill="rgba(244, 197, 83, 0.14)"
              stroke="#fae09b"
              strokeWidth="2.4"
              filter="url(#softGlow)"
            />
            {[
              { x: 320, y: 42, label: 'כתר' },
              { x: 402, y: 118, label: 'אבא (חכמה)' },
              { x: 238, y: 118, label: 'אמא (בינה)' },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r="14" fill="#fae09b" filter="url(#softGlow)" />
                {showLabels && (
                  <text
                    x={node.x === 320 ? 320 : node.x > 320 ? 470 : 170}
                    y={node.x === 320 ? 22 : node.y + 4}
                    textAnchor="middle"
                    fill="#fff6d6"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {node.label}
                  </text>
                )}
              </g>
            ))}
          </g>

          {/* Divider line between GAR & ZAT */}
          <line x1="90" y1="154" x2="550" y2="154" stroke="rgba(244, 197, 83, 0.4)" strokeWidth="1.5" strokeDasharray="6 5" />

          {/* Lower ZAT (7 fragile circles) */}
          <g opacity={activeStep >= 1 ? 1 : 0.3} style={{ transition: 'opacity 0.5s ease' }}>
            {[160, 213, 266, 320, 374, 427, 480].map((x, idx) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy="238"
                  r="18"
                  fill="rgba(111, 178, 247, 0.16)"
                  stroke={activeStep >= 2 ? '#f59e6b' : '#7cb8e8'}
                  strokeWidth="2"
                />
                {showLabels && (
                  <text x={x} y="242" textAnchor="middle" fill="#e6eefc" fontSize="11" fontWeight="700">
                    {['ח׳', 'ג׳', 'ת׳', 'נ׳', 'ה׳', 'י׳', 'מ׳'][idx]}
                  </text>
                )}
              </g>
            ))}
          </g>

          {showLabels && (
            <g>
              <text x="320" y="146" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                ג״ר העליונות — כוונת השפעה ויציבות מלאה
              </text>
              <text x="320" y="294" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                ז״ת (שבעת המלכים) — כלי הקבלה העדינים שעומדים במבחן
              </text>
              {activeStep >= 2 && (
                <text x="320" y="346" textAnchor="middle" fill="#ffd9c2" fontSize="12.5" fontWeight="700">
                  ההבדל בתפקיד מסביר מדוע הראש עמד באור והז״ת נשברו
                </text>
              )}
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 2 OT 2: ACHOR BEACHOR ==================== */}
      {diagramId === 'p7-achor-beachor' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

          {/* Protective shield between them */}
          <line
            x1="320"
            y1="92"
            x2="320"
            y2="258"
            stroke="rgba(148, 163, 184, 0.55)"
            strokeWidth="3"
            strokeDasharray="6 5"
          />

          {/* Right Sphere (Abba facing right/outward) */}
          <circle cx="420" cy="175" r="56" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2.2" />
          <path d="M 484 175 L 534 175" stroke="#fae09b" strokeWidth="3" />
          <polygon points="542,175 528,167 528,183" fill="#fae09b" />

          {/* Left Sphere (Ima facing left/outward) */}
          <circle cx="220" cy="175" r="56" fill="rgba(111, 178, 247, 0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
          <path d="M 156 175 L 106 175" stroke="#7cb8e8" strokeWidth="3" />
          <polygon points="98,175 112,167 112,183" fill="#7cb8e8" />

          {/* Calm ZAT below */}
          {activeStep >= 2 && (
            <g className="svg-fade-in">
              <rect x="190" y="280" width="260" height="34" rx="17" fill="rgba(74, 222, 128, 0.12)" stroke="rgba(74, 222, 128, 0.45)" />
              {showLabels && (
                <text x="320" y="302" textAnchor="middle" fill="#bbf7d0" fontSize="12.5" fontWeight="700">
                  שבעת המלכים מתקיימים בשקט ובשלום (קטנות)
                </text>
              )}
            </g>
          )}

          {showLabels && (
            <g>
              <text x="420" y="180" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">אבא</text>
              <text x="220" y="180" textAnchor="middle" fill="#e6f2ff" fontSize="15" fontWeight="800">אמא</text>
              <rect x="205" y="26" width="230" height="30" rx="15" fill="rgba(148, 163, 184, 0.16)" stroke="rgba(148, 163, 184, 0.45)" />
              <text x="320" y="46" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">
                מצב ״אחור באחור״ — צמצום והגנה
              </text>
              <text x="320" y="354" textAnchor="middle" fill="#9fb5e3" fontSize="12.5">
                הסתפקות באור חסדים עדין כדי לא להעמיס על הכלים הצעירים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 2 OT 3: PANIM BEPANIM ==================== */}
      {diagramId === 'p7-panim-bepanim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

          {/* Brilliant golden bridge between Abba & Ima */}
          {activeStep >= 1 && (
            <rect
              x="255"
              y="135"
              width="130"
              height="52"
              rx="20"
              fill="url(#einSofGlow)"
              opacity="0.88"
              filter="url(#strongGlow)"
              className="svg-fade-in"
            />
          )}

          {/* Abba & Ima turned face-to-face */}
          <circle cx="420" cy="160" r="56" fill="rgba(244, 197, 83, 0.25)" stroke="#fff2be" strokeWidth="2.8" filter="url(#softGlow)" />
          <circle cx="220" cy="160" r="56" fill="rgba(111, 178, 247, 0.25)" stroke="#cde5ff" strokeWidth="2.8" filter="url(#softGlow)" />

          {/* Arrows pointing toward each other */}
          <line x1="354" y1="160" x2="332" y2="160" stroke="#ffffff" strokeWidth="3" />
          <line x1="286" y1="160" x2="308" y2="160" stroke="#ffffff" strokeWidth="3" />

          {/* Descending Gadlut light stream in Step 3 */}
          {activeStep >= 2 && (
            <g className="svg-fade-in">
              <polygon points="292,190 348,190 375,326 265,326" fill="url(#kavBeam)" opacity="0.65" filter="url(#softGlow)" />
            </g>
          )}

          {showLabels && (
            <g>
              <text x="420" y="165" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">אבא</text>
              <text x="220" y="165" textAnchor="middle" fill="#e6f2ff" fontSize="15" fontWeight="800">אמא</text>
              <rect x="195" y="24" width="250" height="30" rx="15" fill="rgba(244, 197, 83, 0.18)" stroke="rgba(244, 197, 83, 0.55)" />
              <text x="320" y="44" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                חזרה ״פנים בפנים״ — זיווג הגדלות
              </text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                {activeStep >= 2
                  ? 'שפע אור הגדלות מתפשט ויורד מטה אל עולם הנקודים'
                  : 'חכמה ובינה פונות זו לזו כדי לפתוח את שער השפע השלם'}
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 2 OT 4: ROSH UNBROKEN ==================== */}
      {diagramId === 'p7-rosh-unbroken' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />

          {/* Upper sea of golden Gadlut light */}
          <rect x="0" y="0" width="640" height="220" fill="url(#einSofGlow)" opacity="0.22" />

          {/* Three Radiant Unbreakable Spheres in a protective golden halo */}
          <ellipse
            cx="320"
            cy="128"
            rx="190"
            ry="82"
            fill="rgba(244, 197, 83, 0.12)"
            stroke="#fae09b"
            strokeWidth={activeStep >= 1 ? 3 : 1.8}
            filter="url(#softGlow)"
          />

          {[
            { x: 320, y: 82, name: 'כתר' },
            { x: 420, y: 152, name: 'אבא' },
            { x: 220, y: 152, name: 'אמא' },
          ].map((s) => (
            <g key={s.name}>
              <circle cx={s.x} cy={s.y} r="28" fill="rgba(255, 246, 214, 0.25)" stroke="#ffffff" strokeWidth="2.2" filter="url(#softGlow)" />
              {showLabels && (
                <text x={s.x} y={s.y + 5} textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">
                  {s.name}
                </text>
              )}
            </g>
          ))}

          {/* Horizon line */}
          <line x1="40" y1="232" x2="600" y2="232" stroke="#fae09b" strokeWidth="2" strokeDasharray="8 5" />

          {/* Lower anchor message */}
          {activeStep >= 2 && (
            <g className="svg-fade-in">
              <line x1="320" y1="212" x2="320" y2="296" stroke="#fae09b" strokeWidth="3" strokeDasharray="5 4" />
              <circle cx="320" cy="306" r="10" fill="#fae09b" filter="url(#softGlow)" />
            </g>
          )}

          {showLabels && (
            <g>
              <text x="320" y="266" textAnchor="middle" fill="#fae2a2" fontSize="13.5" fontWeight="800">
                מגן הנתינה (״חפץ חסד״) — הראש נשאר שלם ללא כל סדק
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#cbd5e1" fontSize="12.5" fontWeight="600">
                בזכות שלמות הראש נשמר העוגן שירים ויתקן את שבעת הכלים שמתחתיו
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 3 OT 1: PNIMIUT & CHITZONIUT ==================== */}
      {diagramId === 'p7-pnimiut-chitzoniut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle
            cx={activeStep === 1 ? 245 : 320}
            cy="185"
            r="96"
            fill="rgba(111, 178, 247, 0.12)"
            stroke="#7cb8e8"
            strokeWidth="2.8"
            strokeDasharray={activeStep === 1 ? '10 6' : undefined}
            style={{ transition: 'cx 0.7s ease' }}
          />
          <circle
            cx={activeStep === 1 ? 395 : 320}
            cy="185"
            r="52"
            fill="rgba(244, 197, 83, 0.3)"
            stroke="#fae09b"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'cx 0.7s ease' }}
          />
          {showLabels && (
            <g>
              <text x={activeStep === 1 ? 395 : 320} y="190" textAnchor="middle" fill="#fff8de" fontSize="14" fontWeight="800">
                פנימיות (לב)
              </text>
              <text x={activeStep === 1 ? 245 : 320} y={activeStep === 1 ? 190 : 114} textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                חיצוניות (מעטפת)
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                {activeStep === 0
                  ? 'פנימיות וחיצוניות מאוחדות יחד בכל כלי'
                  : activeStep === 1
                  ? 'בשבירה: נתק זמני בין הפנימיות לחיצוניות'
                  : 'בתיקון: אחדות מחודשת — תוכו כברו'}
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 3 OT 2: FALLING ORDER ==================== */}
      {diagramId === 'p7-falling-order' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'חסד', x: 540, y: 74, req: 0 },
            { name: 'גבורה', x: 466, y: 118, req: 1 },
            { name: 'תפארת', x: 392, y: 162, req: 1 },
            { name: 'נצח', x: 318, y: 206, req: 1 },
            { name: 'הוד', x: 244, y: 250, req: 1 },
            { name: 'יסוד', x: 170, y: 294, req: 1 },
          ].map((k) => {
            const lit = activeStep >= k.req;
            return (
              <g key={k.name} opacity={lit ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
                <circle cx={k.x} cy={k.y} r="24" fill="rgba(251, 146, 60, 0.18)" stroke="#f59e6b" strokeWidth="2.2" />
                {showLabels && (
                  <text x={k.x} y={k.y + 5} textAnchor="middle" fill="#ffd9c2" fontSize="12" fontWeight="700">
                    {k.name}
                  </text>
                )}
              </g>
            );
          })}
          {activeStep >= 1 && (
            <path d="M 520 88 L 190 282" stroke="#fae09b" strokeWidth="2.5" strokeDasharray="6 4" filter="url(#softGlow)" />
          )}
          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              {activeStep >= 2
                ? 'בנפילה המדורגת התערבבו חלקי הכלים והכינו שיתוף פעולה עתידי'
                : 'סדר הנפילה המדורג מלמעלה למטה: חסד ← גבורה ← תפארת ← נצח ← הוד ← יסוד'}
            </text>
          )}
        </g>
      )}

      {/* ==================== CH 3 OT 3: MALCHUT SURVIVAL ==================== */}
      {diagramId === 'p7-malchut-survival' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <polygon
            points="320,115 390,195 320,275 250,195"
            fill="rgba(244, 197, 83, 0.24)"
            stroke="#fff6d6"
            strokeWidth={activeStep >= 1 ? 3.2 : 2}
            filter="url(#softGlow)"
          />
          {activeStep >= 2 && (
            <line x1="320" y1="30" x2="320" y2="115" stroke="#fae09b" strokeWidth="3.5" strokeDasharray="6 4" filter="url(#softGlow)" />
          )}
          {showLabels && (
            <g>
              <text x="320" y="192" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">שורש המלכות</text>
              <text x="320" y="214" textAnchor="middle" fill="#fae09b" fontSize="12">אבן הפינה ששרדה</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                גם בשיא השבירה נשמר שורש חי במלכות שממנו נבנה עולם האצילות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 3 OT 4: RAPACH PRESERVATION ==================== */}
      {diagramId === 'p7-rapach-preservation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            [150, 240], [235, 275], [320, 235], [405, 275], [490, 240],
            [195, 170], [320, 155], [445, 170],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="18" fill="rgba(111, 178, 247, 0.14)" stroke="#64748b" strokeWidth="1.5" />
              {activeStep >= 1 && (
                <circle
                  cx={x}
                  cy={y}
                  r="5.5"
                  fill="#fae09b"
                  filter="url(#strongGlow)"
                  className="svg-pulse-slow"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              )}
              {activeStep >= 2 && (
                <line x1={x} y1={y} x2="320" y2="54" stroke="#fae09b" strokeOpacity="0.32" strokeWidth="1.3" />
              )}
            </g>
          ))}
          {activeStep >= 2 && <circle cx="320" cy="54" r="14" fill="#fff6d6" filter="url(#strongGlow)" />}
          {showLabels && (
            <g>
              <rect x="195" y="18" width="250" height="28" rx="14" fill="rgba(244, 197, 83, 0.16)" stroke="rgba(244, 197, 83, 0.5)" />
              <text x="320" y="36" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                ״מרחפת״ = מ״ת רפ״ח (288 ניצוצות חיים)
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                בכל כלי שבור טמון ניצוץ אור המחייה אותו ומאפשר את בירורו
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 4 OT 1: TORAH KINGS MAP ==================== */}
      {diagramId === 'p7-torah-kings-map' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {['בלע', 'יובב', 'חושם', 'הדד', 'שמלה', 'שאול', 'בעל חנן'].map((name, i) => {
            const x = 565 - i * 64;
            return (
              <g key={name}>
                <circle cx={x} cy="175" r="24" fill="rgba(111, 178, 247, 0.16)" stroke="#7cb8e8" strokeWidth="1.8" />
                {showLabels && (
                  <text x={x} y="179" textAnchor="middle" fill="#e6eefc" fontSize="10.5" fontWeight="700">
                    {name}
                  </text>
                )}
              </g>
            );
          })}

          {activeStep >= 2 && (
            <g className="svg-fade-in">
              <circle cx="88" cy="175" r="36" fill="rgba(244, 197, 83, 0.28)" stroke="#fff6d6" strokeWidth="3" filter="url(#softGlow)" />
              {showLabels && (
                <g>
                  <text x="88" y="172" textAnchor="middle" fill="#fff8de" fontSize="13" fontWeight="800">הדר</text>
                  <text x="88" y="190" textAnchor="middle" fill="#fae09b" fontSize="10">מלך ח׳ (תיקון)</text>
                </g>
              )}
            </g>
          )}

          {showLabels && (
            <g>
              <text x="375" y="122" textAnchor="middle" fill="#94a3b8" fontSize="12.5" fontWeight="700">
                7 מלכי אדום (״וימת״ — עולם התוהו)
              </text>
              <text x="320" y="340" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                משבעה מלכים בודדים שמתו ← אל המלך השמיני הדר הפותח את התיקון
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 4 OT 2: FIRST THREE KINGS ==================== */}
      {diagramId === 'p7-first-three-kings' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="320" cy="94" r="34" fill="rgba(255, 246, 214, 0.18)" stroke="#fae09b" strokeWidth="2.2" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="465" cy="215" r="46" fill="rgba(244, 197, 83, 0.16)" stroke="#f4c553" strokeWidth="2.4" />
            <circle cx="175" cy="215" r="46" fill="rgba(111, 178, 247, 0.16)" stroke="#6fb2f7" strokeWidth="2.4" />
          </g>
          {activeStep >= 2 && (
            <line x1="230" y1="215" x2="410" y2="215" stroke="#ff9e8a" strokeWidth="2.5" strokeDasharray="6 6" />
          )}
          {showLabels && (
            <g>
              <text x="320" y="99" textAnchor="middle" fill="#fff8de" fontSize="13" fontWeight="800">בלע (דעת)</text>
              <text x="465" y="212" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="800">יובב (חסד)</text>
              <text x="465" y="230" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">נתינה ללא גבול</text>
              <text x="175" y="212" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="800">חושם (גבורה)</text>
              <text x="175" y="230" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">גבול ללא רכות</text>
              <text x="320" y="346" textAnchor="middle" fill="#ffd9c2" fontSize="13" fontWeight="700">
                ללא קו אמצעי מאזן, שני הקצוות אינם יכולים להחזיק את האור לבדם
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 4 OT 3: LAST FOUR KINGS ==================== */}
      {diagramId === 'p7-last-four-kings' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'הדד (תפארת)', x: 510 },
            { name: 'שמלה (נצח)', x: 385 },
            { name: 'שאול (הוד)', x: 260 },
            { name: 'בעל חנן (יסוד)', x: 135 },
          ].map((k) => (
            <g key={k.name}>
              <rect x={k.x - 52} y="138" width="104" height="68" rx="16" fill="rgba(111, 178, 247, 0.14)" stroke="#7cb8e8" strokeWidth="2" />
              {showLabels && (
                <text x={k.x} y="177" textAnchor="middle" fill="#e6eefc" fontSize="11.5" fontWeight="700">
                  {k.name}
                </text>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <rect x="175" y="54" width="290" height="30" rx="15" fill="rgba(251, 146, 60, 0.15)" stroke="rgba(251, 146, 60, 0.5)" />
              <text x="320" y="74" textAnchor="middle" fill="#ffd9c2" fontSize="12.5" fontWeight="700">
                בכולם אין זיווג ואישה — עמידה בודדת ללא שותפות
              </text>
              <text x="320" y="330" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                סיום תקופת התוהו: המערכת כולה מוכנה לשער התיקון של המלך השמיני
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 4 OT 4: EIGHTH KING HADAR ==================== */}
      {diagramId === 'p7-eighth-king-hadar' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {activeStep >= 2 && (
            <path d="M 150 285 A 170 170 0 0 1 490 285" fill="none" stroke="#fae09b" strokeWidth="5" filter="url(#softGlow)" className="svg-fade-in" />
          )}
          <circle cx="385" cy="195" r="54" fill="rgba(244, 197, 83, 0.24)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="255" cy="195" r="54" fill="rgba(111, 178, 247, 0.24)" stroke="#cde5ff" strokeWidth="2.8" filter="url(#softGlow)" />
          </g>
          {showLabels && (
            <g>
              <text x="385" y="192" textAnchor="middle" fill="#fff8de" fontSize="14" fontWeight="800">הדר</text>
              <text x="385" y="210" textAnchor="middle" fill="#fae09b" fontSize="11">משפיע (איזון)</text>
              <text x="255" y="192" textAnchor="middle" fill="#e6f2ff" fontSize="14" fontWeight="800">מהיטבאל</text>
              <text x="255" y="210" textAnchor="middle" fill="#cde5ff" fontSize="11">קבלה להטיב</text>
              <rect x="190" y="26" width="260" height="30" rx="15" fill="rgba(74, 222, 128, 0.16)" stroke="rgba(74, 222, 128, 0.5)" />
              <text x="320" y="46" textAnchor="middle" fill="#bbf7d0" fontSize="13" fontWeight="700">
                ללא ״וימת״ — תחילת עולם התיקון הנצחי!
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שותפות של משפיע ומקבל בתוך שלושת הקווים יוצרת קיום נצחי
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 5 OT 1: BIYA FORMATION ==================== */}
      {diagramId === 'p7-biya-formation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="0" y="0" width="640" height="106" fill="rgba(244, 197, 83, 0.12)" />
          <line x1="20" y1="108" x2="620" y2="108" stroke="#fae09b" strokeWidth="3" strokeDasharray="10 6" filter="url(#softGlow)" />
          {[
            { name: 'עולם הבריאה', sub: 'הכלים הזכים יותר מתחת לפרסא', y: 132, color: '#7cb8e8' },
            { name: 'עולם היצירה', sub: 'הכלים הבינוניים — עיצוב התכונות', y: 204, color: '#818cf8' },
            { name: 'עולם העשייה', sub: 'הכלים העבים — מרחב הבחירה החופשית', y: 276, color: '#94a3b8' },
          ].map((w) => (
            <g key={w.name} opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x="90" y={w.y} width="460" height="56" rx="14" fill="rgba(255,255,255,0.05)" stroke={w.color} strokeWidth="2" />
              {showLabels && (
                <g>
                  <text x="320" y={w.y + 24} textAnchor="middle" fill="#f3f6fc" fontSize="14" fontWeight="800">{w.name}</text>
                  <text x="320" y={w.y + 44} textAnchor="middle" fill="#cbd5e1" fontSize="11.5">{w.sub}</text>
                </g>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="54" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">עולם האצילות (מעל הפרסא — אחדות והשפעה)</text>
              <text x="320" y="362" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                הכלים ורפ״ח הניצוצות מתחת לפרסא הפכו לשלושת עולמות בי״ע
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 5 OT 2: BIRUR & ALIYAT MAN ==================== */}
      {diagramId === 'p7-birur-man' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <line x1="20" y1="168" x2="620" y2="168" stroke="#fae09b" strokeWidth="2.5" strokeDasharray="9 5" />
          {[190, 320, 450].map((x) => (
            <g key={x}>
              <circle cx={x} cy="295" r="9" fill="#fae09b" filter="url(#strongGlow)" />
              {activeStep >= 1 && (
                <g className="svg-fade-in">
                  <line x1={x} y1="284" x2={x} y2="86" stroke="#fae09b" strokeWidth="3.2" strokeDasharray="6 4" filter="url(#softGlow)" />
                  <polygon points={`${x},74 ${x - 8},90 ${x + 8},90`} fill="#fff6d6" />
                </g>
              )}
            </g>
          ))}
          {activeStep >= 2 && (
            <rect x="160" y="24" width="320" height="44" rx="18" fill="url(#einSofGlow)" opacity="0.88" filter="url(#softGlow)" className="svg-fade-in" />
          )}
          {showLabels && (
            <g>
              {activeStep >= 2 && (
                <text x="320" y="51" textAnchor="middle" fill="#3a2104" fontSize="14.5" fontWeight="800">
                  עולם האצילות משיב שפע מתוקן
                </text>
              )}
              <rect x="235" y="154" width="170" height="28" rx="14" fill="#0b1124" stroke="#fae09b" strokeWidth="1.4" />
              <text x="320" y="172" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">מעבר הפרסא בעליית מ״ן</text>
              <text x="320" y="348" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="700">
                בחירה בטוב ותפילה כנה מעלות את הניצוצות מבי״ע אל האצילות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== CH 5 OT 3: GATEWAY TO ATZILUT ==================== */}
      {diagramId === 'p7-gateway-atzilut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <path d="M 150 280 A 170 170 0 0 1 490 280" fill="none" stroke="#fae09b" strokeWidth="4" opacity="0.7" filter="url(#softGlow)" />
          <rect x="165" y="110" width="84" height="175" rx="16" fill="rgba(111, 178, 247, 0.16)" stroke="#6fb2f7" strokeWidth="2.2" />
          <rect x="276" y="78" width="88" height="214" rx="18" fill="rgba(255, 246, 214, 0.24)" stroke="#ffffff" strokeWidth="2.8" filter="url(#softGlow)" />
          <rect x="391" y="110" width="84" height="175" rx="16" fill="rgba(244, 197, 83, 0.16)" stroke="#f4c553" strokeWidth="2.2" />
          {showLabels && (
            <g>
              <text x="433" y="196" textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">ימין</text>
              <text x="320" y="185" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800">אמצע</text>
              <text x="207" y="196" textAnchor="middle" fill="#cde5ff" fontSize="13.5" fontWeight="800">שמאל</text>
              <rect x="175" y="22" width="290" height="30" rx="15" fill="rgba(74, 222, 128, 0.16)" stroke="rgba(74, 222, 128, 0.5)" />
              <text x="320" y="42" textAnchor="middle" fill="#bbf7d0" fontSize="13" fontWeight="700">
                נפתח השער אל עולם האצילות (חלק ח׳)
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                סיום חלק ז׳: מעולם התוהו אל בניין שלושת הקווים הנצחי
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
