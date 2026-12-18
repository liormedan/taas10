import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part11DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part11Diagrams: React.FC<Part11DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P11 CH 1 OT 1: THREE HEADS OVERVIEW ==================== */}
      {diagramId === 'p11-three-heads-overview' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Gulgalta outer crown arch */}
          <g opacity={activeStep >= 0 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="175" rx="225" ry="130" fill="rgba(255, 246, 214, 0.09)" stroke="#fff6d6" strokeWidth="2.8" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="76" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                גולגלתא — כלי הכתר והאור המקיף
              </text>
            )}
          </g>
          {/* Step 2: Avira Dachya middle pure air layer */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="190" rx="165" ry="90" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.4" strokeDasharray="7 5" />
            {showLabels && (
              <text x="320" y="132" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700">
                אווירא דכיא — שכבת חסדים זכה ומאזנת
              </text>
            )}
          </g>
          {/* Step 3: Mocha Stimaa inner wisdom core */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="212" rx="102" ry="52" fill="rgba(250, 224, 155, 0.2)" stroke="#fae09b" strokeWidth="2.5" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="320" y="208" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                  מוחא סתימאה
                </text>
                <text x="320" y="228" textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  שורש החכמה הגנוזה
                </text>
              </g>
            )}
          </g>
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              שלושת הראשים של אריך אנפין — הנגשה מדורגת ובטוחה של אור הכתר והחכמה
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 1 OT 2: AVIRA DACHYA BRIDGE ==================== */}
      {diagramId === 'p11-avira-dachya-bridge' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Top Gulgalta & Bottom Mocha Stimaa */}
          <rect x="140" y="36" width="360" height="58" rx="16" fill="rgba(255, 246, 214, 0.16)" stroke="#fff6d6" strokeWidth="2.4" />
          <rect x="140" y="246" width="360" height="58" rx="16" fill="rgba(250, 224, 155, 0.15)" stroke="#fae09b" strokeWidth="2.4" />
          {showLabels && (
            <g>
              <text x="320" y="63" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                גולגלתא (אור הכתר העליון)
              </text>
              <text x="320" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                עוצמת רצון אינסופית
              </text>
              <text x="320" y="273" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                מוחא סתימאה (שורש החכמה)
              </text>
              <text x="320" y="292" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                זקוק למרחב מוגן כדי להאיר
              </text>
            </g>
          )}
          {/* Step 2: Avira Dachya middle cushion */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="95" y="128" width="450" height="84" rx="22" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.4" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="320" y="164" textAnchor="middle" fill="#bae6fd" fontSize="15" fontWeight="800">
                  אווירא דכיא — אוויר זך של חסדים
                </text>
                <text x="320" y="188" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  מפריד להגנה ובו-זמנית מחבר כגשר שקוף
                </text>
              </g>
            )}
          </g>
          {/* Step 3: Gentle beam passing through */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="314" y="94" width="12" height="152" rx="6" fill="url(#kavBeam)" filter="url(#softGlow)" />
          </g>
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              אווירא דכיא מלביש את החכמה בחסדים ומאפשר מעבר בטוח מהכתר
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 1 OT 3: KETER CHOCHMA HOLD ==================== */}
      {diagramId === 'p11-keter-chochma-hold' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Keter top circle */}
          <circle cx="320" cy="78" r="46" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="75" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">כתר</text>
              <text x="320" y="93" textAnchor="middle" fill="#e2e8f0" fontSize="11">רצון להטיב</text>
            </g>
          )}
          {/* Step 2: Sync with Avira and Chochma */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="286" y1="112" x2="215" y2="165" stroke="#7cb8e8" strokeWidth="2.4" />
            <line x1="354" y1="112" x2="425" y2="165" stroke="#fae09b" strokeWidth="2.4" />
            <line x1="255" y1="190" x2="385" y2="190" stroke="#a5b4fc" strokeWidth="2.2" strokeDasharray="5 4" />
            <circle cx="195" cy="190" r="44" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.2" />
            <circle cx="445" cy="190" r="44" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="195" y="187" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="800">אווירא</text>
                <text x="195" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="11">איזון חסדים</text>
                <text x="445" y="187" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="800">מוחא</text>
                <text x="445" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="11">שורש חכמה</text>
              </g>
            )}
          </g>
          {/* Step 3: Stable Kav flowing to Atzilut */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="313" y="190" width="14" height="82" rx="7" fill="url(#kavBeam)" filter="url(#softGlow)" />
            <rect x="170" y="272" width="300" height="44" rx="14" fill="rgba(165, 180, 252, 0.18)" stroke="#a5b4fc" strokeWidth="2.2" />
            {showLabels && (
              <text x="320" y="299" textAnchor="middle" fill="#e0e7ff" fontSize="13" fontWeight="700">
                שפע יציב לכל פרצופי עולם האצילות
              </text>
            )}
          </g>
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              רצון (כתר) + חסדים (אווירא) + תבונה (חכמה) = יציבות נצחית
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 2 OT 1: GULGALTA ENCOMPASSING ==================== */}
      {diagramId === 'p11-gulgalta-encompassing' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Ein Sof radiant halo at top */}
          <ellipse cx="320" cy="48" rx="230" ry="26" fill="rgba(255, 248, 220, 0.18)" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="53" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
              הארת אור אין סוף — אור מקיף של כתר
            </text>
          )}
          {/* Step 2: Transparent Gulgalta dome */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path
              d="M 110 270 A 210 175 0 0 1 530 270 Z"
              fill="rgba(255, 246, 214, 0.11)"
              stroke="#fff6d6"
              strokeWidth="3"
              filter="url(#softGlow)"
            />
            {showLabels && (
              <text x="320" y="138" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                גולגלתא דא״א — כיפת הבדולח הזכה
              </text>
            )}
          </g>
          {/* Step 3: Protected inner chamber */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="200" y="184" width="240" height="72" rx="18" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="216" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                  פנימיות מוגנת ומוארת
                </text>
                <text x="320" y="238" textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  שקיפות הכלי מאפשרת לאור המקיף לשמור ולהאיר
                </text>
              </g>
            )}
          </g>
          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              גולגלתא דא״א — כלי שקוף שכולו נתינה, מחזיק את האור המקיף
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 2 OT 2: TAL DEBDOLCHA FLOW ==================== */}
      {diagramId === 'p11-tal-debdolcha-flow' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Gulgalta arch */}
          <path
            d="M 110 105 Q 320 18 530 105"
            fill="none"
            stroke="#fff6d6"
            strokeWidth="4"
            filter="url(#softGlow)"
          />
          {showLabels && (
            <text x="320" y="54" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
              גולגלתא — מקור טל דבדולחא
            </text>
          )}
          {/* Step 2: Continuous dew drops */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            {[160, 240, 320, 400, 480].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1={95 + (idx === 2 ? -10 : 0)} x2={x} y2="232" stroke="#bae6fd" strokeWidth="1.6" strokeDasharray="4 6" opacity="0.7" />
                <circle cx={x} cy={140 + (idx % 2) * 26} r="7" fill="#e0f2fe" stroke="#fff6d6" strokeWidth="1.5" filter="url(#softGlow)" />
                <circle cx={x} cy={198 + ((idx + 1) % 2) * 20} r="6" fill="#fff6d6" opacity="0.9" />
              </g>
            ))}
            {showLabels && (
              <text x="320" y="122" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700">
                נטיפה שקטה ומתמדת ללא הפסקה
              </text>
            )}
          </g>
          {/* Step 3: Revived worlds below */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { x: 160, label: 'אצילות' },
              { x: 320, label: 'בריאה ויצירה' },
              { x: 480, label: 'עשייה ונשמות' },
            ].map((w) => (
              <g key={w.label}>
                <rect x={w.x - 66} y="246" width="132" height="52" rx="14" fill="rgba(186, 230, 253, 0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
                {showLabels && (
                  <text x={w.x} y="277" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700">
                    {w.label}
                  </text>
                )}
              </g>
            ))}
          </g>
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              טל דבדולחא — אור חסדים צלול ובלתי פוסק המחיה את כל העולמות
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 2 OT 3: MOCHA STIMAA VESSEL ==================== */}
      {diagramId === 'p11-mocha-stimaa-vessel' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Outer Gulgalta */}
          <circle cx="320" cy="155" r="118" fill="rgba(255, 246, 214, 0.08)" stroke="#fff6d6" strokeWidth="2.4" />
          {showLabels && (
            <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="700">
              גולגלתא (חסד מקיף מבחוץ)
            </text>
          )}
          {/* Step 2: Mocha Stimaa sealed wisdom core */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="158" r="66" fill="rgba(250, 224, 155, 0.24)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="320" y="154" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                  מוחא סתימאה
                </text>
                <text x="320" y="174" textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  חכמה מאוחדת וגנוזה
                </text>
              </g>
            )}
          </g>
          {/* Step 3: Rays opening to Abba and Ima */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="292" y1="218" x2="215" y2="274" stroke="#7cb8e8" strokeWidth="2.8" filter="url(#softGlow)" />
            <line x1="348" y1="218" x2="425" y2="274" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
            <rect x="135" y="274" width="150" height="42" rx="12" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2" />
            <rect x="355" y="274" width="150" height="42" rx="12" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="210" y="300" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700">פרצוף אמא (בינה)</text>
                <text x="430" y="300" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="700">פרצוף אבא (חכמה)</text>
              </g>
            )}
          </g>
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מן החכמה הסתומה שבמוחא סתימאה נפתחת ההארה אל אבא ואמא
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 3 OT 1: METZACH HARATZON ==================== */}
      {diagramId === 'p11-metzach-haratzon' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Lower jagged din lines */}
          <g opacity={activeStep >= 2 ? 0.35 : 0.9} style={{ transition: 'opacity 0.5s ease' }}>
            <polyline
              points="110,275 160,248 210,275 260,248 310,275 360,248 410,275 460,248 530,275"
              fill="none"
              stroke={activeStep >= 2 ? '#7cb8e8' : '#f87171'}
              strokeWidth="3"
            />
            {showLabels && (
              <text x="320" y="304" textAnchor="middle" fill={activeStep >= 2 ? '#bae6fd' : '#fca5a5'} fontSize="13" fontWeight="700">
                {activeStep >= 2 ? 'הדינים התמתקו והפכו לרחמים ושלווה' : 'קווי דין וקושי במדרגות התחתונות'}
              </text>
            )}
          </g>
          {/* Step 2: Smooth golden Forehead of Will */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path
              d="M 105 112 Q 320 42 535 112 L 515 160 Q 320 112 125 160 Z"
              fill="rgba(250, 224, 155, 0.24)"
              stroke="#fff6d6"
              strokeWidth="2.8"
              filter="url(#softGlow)"
            />
            {showLabels && (
              <g>
                <text x="320" y="102" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                  מצח הרצון — רעוא דרעוין
                </text>
                <text x="320" y="124" textAnchor="middle" fill="#fde68a" fontSize="12">
                  רצון הרצונות הטהור להטיב
                </text>
              </g>
            )}
          </g>
          {/* Step 3: Softening golden rays descending */}
          <g opacity={activeStep >= 2 ? 1 : 0.12} style={{ transition: 'opacity 0.5s ease' }}>
            {[170, 245, 320, 395, 470].map((x) => (
              <line key={x} x1={x} y1="150" x2={x} y2="255" stroke="#fae09b" strokeWidth="2.4" filter="url(#softGlow)" />
            ))}
          </g>
          {showLabels && (
            <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              גילוי מצח הרצון ממתיק כל דין באור פנים של רחמים גמורים
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 3 OT 2: EIN PEKICHA OPEN ==================== */}
      {diagramId === 'p11-ein-pekicha-open' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: One unified radiant eye */}
          <path
            d="M 135 155 Q 320 45 505 155 Q 320 265 135 155 Z"
            fill="rgba(186, 230, 253, 0.14)"
            stroke="#fff6d6"
            strokeWidth="3"
            filter="url(#softGlow)"
          />
          <circle cx="320" cy="155" r="48" fill="rgba(250, 224, 155, 0.24)" stroke="#fae09b" strokeWidth="2.8" />
          <circle cx="320" cy="155" r="20" fill="#fff6d6" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="54" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
              עין פקיחא — עין אחת שכולה ימין ורחמים
            </text>
          )}
          {/* Step 2: Always open - no eyelids ring */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="155" r="82" fill="none" stroke="#7cb8e8" strokeWidth="2" strokeDasharray="6 6" />
            {showLabels && (
              <text x="320" y="256" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700">
                ללא עפעפיים וללא שינה — הנה לא ינום ולא יישן
              </text>
            )}
          </g>
          {/* Step 3: Continuous providence beam */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <polygon points="295,205 345,205 460,315 180,315" fill="rgba(250, 224, 155, 0.15)" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="302" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
                אלומת השגחה רצופה המאירה בכל רגע
              </text>
            )}
          </g>
          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עין פקיחא — שורש ההשגחה האוהבת שאינה נעצמת לעולם
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 3 OT 3: HASHGACHA PRATIT ==================== */}
      {diagramId === 'p11-hashgacha-pratit' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Source above */}
          <ellipse cx="320" cy="64" rx="145" ry="34" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2.5" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="69" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
              מצח הרצון + עין פקיחא
            </text>
          )}
          {/* Step 2: Individual tailored rays */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            {[110, 215, 320, 425, 530].map((x) => (
              <line key={x} x1="320" y1="98" x2={x} y2="255" stroke="#fae09b" strokeWidth="2" opacity="0.85" />
            ))}
          </g>
          {/* Step 3: Every individual soul illuminated */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { x: 110, label: 'פרט א׳' },
              { x: 215, label: 'פרט ב׳' },
              { x: 320, label: 'כל נשמה' },
              { x: 425, label: 'פרט ד׳' },
              { x: 530, label: 'פרט ה׳' },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy="268" r="26" fill="rgba(124, 184, 232, 0.22)" stroke="#bae6fd" strokeWidth="2.2" filter="url(#softGlow)" />
                {showLabels && (
                  <text x={node.x} y="273" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                    {node.label}
                  </text>
                )}
              </g>
            ))}
          </g>
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              השגחה פרטית של חסד ורחמים — כל פרט בבריאה מואר ומכוון לטוב
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 4 OT 1: SAAROT CHANNELS ==================== */}
      {diagramId === 'p11-saarot-channels' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Intense reservoir above */}
          <rect x="130" y="34" width="380" height="62" rx="20" fill="rgba(255, 246, 214, 0.2)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="70" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
              מאגר החכמה במוחא סתימאה ובגולגלתא
            </text>
          )}
          {/* Step 2: Fine white channels (Saarot) */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            {[155, 202, 249, 296, 344, 391, 438, 485].map((x) => (
              <path
                key={x}
                d={`M ${x} 96 C ${x - 10} 145, ${x + 10} 195, ${x} 248`}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="2.4"
                opacity="0.9"
                filter="url(#softGlow)"
              />
            ))}
            {showLabels && (
              <text x="320" y="176" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="800">
                שערות רישא — צינורות דקים וצחורים של צמצום לטובה
              </text>
            )}
          </g>
          {/* Step 3: Safe reception below */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="115" y="250" width="410" height="54" rx="16" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.2" />
            {showLabels && (
              <text x="320" y="282" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700">
                העולמות התחתונים מקבלים מנות חכמה מדודות ובטוחות
              </text>
            )}
          </g>
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              כל שערה היא נתיב נפרד המצמצם את האור העצום לשפע בר-קליטה
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 4 OT 2: REISHA UNITY ==================== */}
      {diagramId === 'p11-reisha-unity' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Center core of 3 heads */}
          <circle cx="320" cy="172" r="54" fill="rgba(255, 246, 214, 0.2)" stroke="#fff6d6" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="168" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">רישא דא״א</text>
              <text x="320" y="186" textAnchor="middle" fill="#fde68a" fontSize="11">אחדות הכתר</text>
            </g>
          )}
          {/* Step 2: Surrounding 4 illuminations */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { x: 320, y: 60, label: 'גולגלתא וטל', c: '#fff6d6' },
              { x: 478, y: 120, label: 'אווירא דכיא', c: '#7cb8e8' },
              { x: 162, y: 120, label: 'מוחא סתימאה', c: '#fae09b' },
              { x: 478, y: 235, label: 'מצח הרצון', c: '#fde68a' },
              { x: 162, y: 235, label: 'עין פקיחא', c: '#bae6fd' },
            ].map((item) => (
              <g key={item.label}>
                <line x1="320" y1="172" x2={item.x} y2={item.y} stroke={item.c} strokeWidth="1.6" opacity="0.6" />
                <rect x={item.x - 58} y={item.y - 18} width="116" height="36" rx="12" fill="rgba(15, 23, 42, 0.82)" stroke={item.c} strokeWidth="2" />
                {showLabels && (
                  <text x={item.x} y={item.y + 5} textAnchor="middle" fill={item.c} fontSize="12" fontWeight="700">
                    {item.label}
                  </text>
                )}
              </g>
            ))}
          </g>
          {/* Step 3: Outer unity ring + Saarot */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="172" r="142" fill="none" stroke="#fae09b" strokeWidth="1.8" strokeDasharray="6 6" />
            <rect x="242" y="274" width="156" height="34" rx="12" fill="rgba(248, 250, 252, 0.14)" stroke="#f8fafc" strokeWidth="2" />
            {showLabels && (
              <text x="320" y="296" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                שערות הראש (הנגשה)
              </text>
            )}
          </g>
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              כל תיקוני רישא דא״א מתאחדים להנהגה אחת של חכמה, חסד ורחמים
            </text>
          )}
        </g>
      )}

      {/* ==================== P11 CH 4 OT 3: GATEWAY PART 12 ==================== */}
      {diagramId === 'p11-gateway-part12' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Part 11 Reisha completed */}
          <rect x="375" y="68" width="210" height="190" rx="22" fill="rgba(255, 246, 214, 0.14)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="480" y="122" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                חלק י״א
              </text>
              <text x="480" y="148" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="700">
                תיקוני רישא דא״א
              </text>
              <text x="480" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                גולגלתא, מוחא, אווירא
              </text>
              <text x="480" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                מצח הרצון ועין פקיחא
              </text>
            </g>
          )}
          {/* Step 2: Bridge from Saarot to Dikna */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="268" y="156" width="104" height="14" rx="7" fill="url(#kavBeam)" filter="url(#softGlow)" />
            <polygon points="274,146 254,163 274,180" fill="#fae09b" />
            {showLabels && (
              <text x="320" y="138" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700">
                משערות הראש
              </text>
            )}
          </g>
          {/* Step 3: Part 12 Dikna gateway */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="55" y="68" width="200" height="190" rx="22" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.6" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="155" y="122" textAnchor="middle" fill="#bae6fd" fontSize="15" fontWeight="800">
                  חלק י״ב
                </text>
                <text x="155" y="148" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
                  תיקוני דיקנא דא״א
                </text>
                <text x="155" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  י״ג תיקוני דיקנא
                </text>
                <text x="155" y="196" textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  שלוש-עשרה מידות הרחמים
                </text>
              </g>
            )}
          </g>
          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מן המעיין שבראש א״א אל י״ג נחלי הרחמים של תיקוני הדיקנא
            </text>
          )}
        </g>
      )}
    </>
  );
};
