import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part12DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part12Diagrams: React.FC<Part12DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P12 CH 1 OT 1: DIKNA ESSENCE ==================== */}
      {diagramId === 'p12-dikna-essence' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Crown of Arich Anpin */}
          <ellipse cx="320" cy="68" rx="145" ry="34" fill="rgba(255, 246, 214, 0.16)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="73" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
              ראש אריך אנפין (כתר דאצילות)
            </text>
          )}

          {/* 13 golden channels of Dikna */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            {Array.from({ length: 13 }).map((_, i) => {
              const xTop = 200 + i * 20;
              const xMid = 170 + i * 25;
              return (
                <path
                  key={i}
                  d={`M ${xTop} 102 Q ${xMid} 165 ${xMid} 214`}
                  fill="none"
                  stroke={i % 2 === 0 ? '#fae09b' : '#93c5fd'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              );
            })}
            <rect x="145" y="138" width="350" height="44" rx="14" fill="rgba(15, 23, 42, 0.78)" stroke="#fae09b" strokeWidth="1.8" />
            {showLabels && (
              <text x="320" y="165" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="700">
                י״ג תיקוני דיקנא — גשר הצמצום והרחמים
              </text>
            )}
          </g>

          {/* Lower Partzufim of Atzilut */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="355" y="224" width="160" height="62" rx="14" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2" />
            <rect x="125" y="224" width="160" height="62" rx="14" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="435" y="252" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="800">אבא ואמא</text>
                <text x="435" y="272" textAnchor="middle" fill="#cbd5e1" fontSize="11">חוכמה ובינה</text>
                <text x="205" y="252" textAnchor="middle" fill="#7cb8e8" fontSize="13" fontWeight="800">זעיר אנפין</text>
                <text x="205" y="272" textAnchor="middle" fill="#cbd5e1" fontSize="11">מידות והנהגה</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              הדיקנא מרככת את אור הכתר העצום ומנגישה אותו ברחמים אל כל האצילות
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 1 OT 2: SEAROT CHANNELS ==================== */}
      {diagramId === 'p12-searot-channels' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Intense upper beam */}
          <rect x="285" y="24" width="70" height="72" rx="12" fill="url(#kavBeam)" opacity="0.9" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="65" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">
              אור הכתר
            </text>
          )}

          {/* Hair-thin precision channels */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            {[160, 200, 240, 280, 320, 360, 400, 440, 480].map((targetX, idx) => (
              <path
                key={idx}
                d={`M 320 96 C 320 148, ${targetX} 148, ${targetX} 222`}
                fill="none"
                stroke="#fae09b"
                strokeWidth="1.9"
                strokeDasharray="6 3"
              />
            ))}
            <rect x="195" y="144" width="250" height="36" rx="12" fill="rgba(15, 23, 42, 0.84)" stroke="#fae09b" strokeWidth="1.6" />
            {showLabels && (
              <text x="320" y="167" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                שערות הדיקנא — צינורות ״שיעור״ וצמצום עדין
              </text>
            )}
          </g>

          {/* Calm vessels receiving measured light */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            {[180, 320, 460].map((cx, i) => (
              <g key={i}>
                <rect x={cx - 56} y="226" width="112" height="66" rx="16" fill="rgba(124, 184, 232, 0.15)" stroke="#93c5fd" strokeWidth="2.2" />
                <circle cx={cx} cy="259" r="14" fill="rgba(250, 224, 155, 0.35)" stroke="#fae09b" strokeWidth="1.6" />
              </g>
            ))}
            {showLabels && (
              <g>
                <text x="180" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="11">קליטה עדינה</text>
                <text x="320" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="11">מידה מדויקת</text>
                <text x="460" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="11">ללא שבירת כלים</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              דווקא צמצומן הדק של השערות הופך אותן לצינורות ההשפעה היקרים ביותר
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 1 OT 3: YUD GIMEL MIDOT ==================== */}
      {diagramId === 'p12-yud-gimel-midot' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Sacred circle of 13 stars */}
          <circle cx="320" cy="175" r="118" fill="none" stroke="rgba(250, 224, 155, 0.25)" strokeWidth="2" strokeDasharray="5 5" />
          {Array.from({ length: 13 }).map((_, i) => {
            const angle = (-90 + (i * 360) / 13) * (Math.PI / 180);
            const x = 320 + Math.cos(angle) * 118;
            const y = 175 + Math.sin(angle) * 118;
            const groupStep = i < 7 ? 0 : i < 9 ? 1 : 2;
            const color = i < 7 ? '#fae09b' : i < 9 ? '#7cb8e8' : '#a7f3d0';
            return (
              <g key={i} opacity={activeStep >= groupStep ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
                <line x1="320" y1="175" x2={x} y2={y} stroke={color} strokeWidth="1.2" opacity="0.45" />
                <circle cx={x} cy={y} r="14" fill="rgba(15, 23, 42, 0.9)" stroke={color} strokeWidth="2" />
                {showLabels && (
                  <text x={x} y={y + 4} textAnchor="middle" fill={color} fontSize="11" fontWeight="800">
                    {i + 1}
                  </text>
                )}
              </g>
            );
          })}

          {/* Center core: 13 = Echad / Ahava */}
          <circle cx="320" cy="175" r="46" fill="rgba(250, 224, 155, 0.18)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="170" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">י״ג מידות</text>
              <text x="320" y="190" textAnchor="middle" fill="#fae09b" fontSize="11">אחד • אהבה</text>
            </g>
          )}

          {/* Legend pills */}
          {showLabels && (
            <g>
              <text x="520" y="325" textAnchor="middle" fill="#fae09b" fontSize="11" fontWeight="700">א׳–ז׳: רחמים וסבלנות</text>
              <text x="320" y="325" textAnchor="middle" fill="#7cb8e8" fontSize="11" fontWeight="700">ח׳–ט׳: נוצר חסד</text>
              <text x="120" y="325" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">י׳–י״ג: סליחה ונקה</text>
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                י״ג תיקוני דיקנא הם השורש הרוחני המדויק של י״ג מידות הרחמים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P12 CH 2 OT 1: FIRST TIKUNIM ==================== */}
      {diagramId === 'p12-first-tikunim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top spring */}
          <circle cx="320" cy="56" r="24" fill="rgba(255, 246, 214, 0.25)" stroke="#fff6d6" strokeWidth="2.2" filter="url(#softGlow)" />

          {[
            { title: 'א׳ — א-ל', sub: 'עוצמת החסד', x: 485, c: '#fae09b', min: 0 },
            { title: 'ב׳ — רחום', sub: 'חמלה והקשבה', x: 320, c: '#93c5fd', min: 1 },
            { title: 'ג׳ — חנון', sub: 'מתנת חינם', x: 155, c: '#a7f3d0', min: 2 },
          ].map((item) => (
            <g key={item.title} opacity={activeStep >= item.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <path
                d={`M 320 80 Q ${item.x} 112 ${item.x} 152`}
                fill="none"
                stroke={item.c}
                strokeWidth="2.6"
              />
              <rect x={item.x - 68} y="156" width="136" height="106" rx="18" fill="rgba(255,255,255,0.06)" stroke={item.c} strokeWidth="2.4" />
              {showLabels && (
                <g>
                  <text x={item.x} y="198" textAnchor="middle" fill={item.c} fontSize="15" fontWeight="800">{item.title}</text>
                  <text x={item.x} y="226" textAnchor="middle" fill="#cbd5e1" fontSize="12">{item.sub}</text>
                </g>
              )}
            </g>
          ))}

          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              שלושת התיקונים הראשונים פותחים את הדיקנא בחוזק של חסד, בחמלה ובמתנת חינם
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 2 OT 2: MAZAL ELYON ==================== */}
      {diagramId === 'p12-mazal-elyon' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Mazal source */}
          <rect x="215" y="34" width="210" height="58" rx="29" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="68" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
              מזל עליון (״נוצר״ — נוזל)
            </text>
          )}

          {/* Flowing drops */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 320 92 L 320 140 Q 320 172 440 198" fill="none" stroke="#fae09b" strokeWidth="3" strokeDasharray="7 5" />
            <path d="M 320 92 L 320 140 Q 320 172 200 198" fill="none" stroke="#7cb8e8" strokeWidth="3" strokeDasharray="7 5" />
            <circle cx="320" cy="126" r="7" fill="#fff6d6" />
            <circle cx="378" cy="176" r="6" fill="#fae09b" />
            <circle cx="262" cy="176" r="6" fill="#7cb8e8" />
          </g>

          {/* Abba & Ima */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="370" y="202" width="140" height="68" rx="16" fill="rgba(250, 224, 155, 0.15)" stroke="#fae09b" strokeWidth="2.2" />
            <rect x="130" y="202" width="140" height="68" rx="16" fill="rgba(124, 184, 232, 0.15)" stroke="#7cb8e8" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="440" y="232" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">פרצוף אבא</text>
                <text x="440" y="252" textAnchor="middle" fill="#cbd5e1" fontSize="11">חוכמה (ימין)</text>
                <text x="200" y="232" textAnchor="middle" fill="#7cb8e8" fontSize="14" fontWeight="800">פרצוף אמא</text>
                <text x="200" y="252" textAnchor="middle" fill="#cbd5e1" fontSize="11">בינה (שמאל)</text>
              </g>
            )}
          </g>

          {/* Continuous Zivug bridge */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="270" y1="236" x2="370" y2="236" stroke="#fff6d6" strokeWidth="3" filter="url(#softGlow)" />
            <circle cx="320" cy="236" r="14" fill="rgba(255, 246, 214, 0.35)" stroke="#fff6d6" strokeWidth="2" />
            {showLabels && (
              <text x="320" y="298" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">
                זיווג תדיר של אבא ואמא להחיות את כל האצילות
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              אור המזל העליון נוזל ברציפות מאין סוף ומזין את אבא ואמא
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 2 OT 3: RIGHT LEFT BALANCE ==================== */}
      {diagramId === 'p12-right-left-balance' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right pillar (Chesed) & Left pillar (Gevura) */}
          <rect x="435" y="76" width="128" height="190" rx="18" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2.4" />
          <rect x="77" y="76" width="128" height="190" rx="18" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.4" />
          {showLabels && (
            <g>
              <text x="499" y="138" textAnchor="middle" fill="#fae09b" fontSize="15" fontWeight="800">קו ימין</text>
              <text x="499" y="164" textAnchor="middle" fill="#fff6d6" fontSize="13">ורב חסד</text>
              <text x="499" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="11">הטיה לטוב</text>

              <text x="141" y="138" textAnchor="middle" fill="#7cb8e8" fontSize="15" fontWeight="800">קו שמאל</text>
              <text x="141" y="164" textAnchor="middle" fill="#dbeafe" fontSize="13">גבול וגבורה</text>
              <text x="141" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="11">דיוק ומשפט</text>
            </g>
          )}

          {/* Patience arc (Erech Apayim) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 205 110 Q 320 42 435 110" fill="none" stroke="#a7f3d0" strokeWidth="3" />
            {showLabels && (
              <text x="320" y="64" textAnchor="middle" fill="#a7f3d0" fontSize="13" fontWeight="800">
                ארך אפיים — סבלנות מרגיעה
              </text>
            )}
          </g>

          {/* Middle line (Emet) */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="256" y="114" width="128" height="176" rx="18" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
            <line x1="205" y1="200" x2="256" y2="200" stroke="#fff6d6" strokeWidth="2.2" />
            <line x1="384" y1="200" x2="435" y2="200" stroke="#fff6d6" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="176" textAnchor="middle" fill="#fff6d6" fontSize="16" fontWeight="800">קו אמצעי</text>
                <text x="320" y="204" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="700">ואמת</text>
                <text x="320" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="11">איזון ימין ושמאל</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              תיקונים ד׳–ז׳ מאחדים חסד, גבורה וסבלנות אל תוך קו האמצע של האמת
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 3 OT 1: NOTZER CHESED ==================== */}
      {diagramId === 'p12-notzer-chesed' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Expanding ripples for thousands of generations */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="172" r="138" fill="none" stroke="rgba(250, 224, 155, 0.25)" strokeWidth="2" />
            <circle cx="320" cy="172" r="106" fill="none" stroke="rgba(250, 224, 155, 0.42)" strokeWidth="2.2" />
          </g>

          {/* Protected treasury ring */}
          <g opacity={activeStep >= 1 ? 1 : 0.28} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="172" r="76" fill="rgba(124, 184, 232, 0.12)" stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="8 4" />
          </g>

          {/* Core reservoir */}
          <circle cx="320" cy="172" r="48" fill="rgba(250, 224, 155, 0.24)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="168" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">נוצר חסד</text>
              <text x="320" y="188" textAnchor="middle" fill="#fae09b" fontSize="11">אוצר עליון</text>
            </g>
          )}

          {showLabels && (
            <g>
              <text x="128" y="176" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700" opacity={activeStep >= 1 ? 1 : 0.25}>
                שמירה לדורות
              </text>
              <text x="512" y="176" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700" opacity={activeStep >= 2 ? 1 : 0.25}>
                לאלפים
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                תיקונים ח׳–ט׳: אף ניצוץ של טוב אינו אובד — החסד נשמר ומאיר לאלפי דורות
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P12 CH 3 OT 2: HAMTAKAT DINIM ==================== */}
      {diagramId === 'p12-hamtakat-dinim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* 3 levels of Din / Flaw */}
          {[
            { label: 'עוון', x: 465 },
            { label: 'פשע', x: 320 },
            { label: 'חטאה', x: 175 },
          ].map((item) => {
            const sweetened = activeStep >= 2;
            const embraced = activeStep >= 1;
            return (
              <g key={item.label}>
                {/* Halo of Rachamim wrapping the Din */}
                <circle
                  cx={item.x}
                  cy="210"
                  r="58"
                  fill={sweetened ? 'rgba(250, 224, 155, 0.2)' : 'rgba(147, 197, 253, 0.14)'}
                  stroke={sweetened ? '#fae09b' : '#93c5fd'}
                  strokeWidth="2.4"
                  opacity={embraced ? 1 : 0.08}
                  style={{ transition: 'all 0.5s ease' }}
                />
                {/* Inner shape transforms from sharp/dark to warm/soft */}
                <rect
                  x={item.x - 36}
                  y="174"
                  width="72"
                  height="72"
                  rx={sweetened ? 36 : 8}
                  fill={sweetened ? 'rgba(255, 246, 214, 0.26)' : 'rgba(148, 163, 184, 0.22)'}
                  stroke={sweetened ? '#fff6d6' : '#f87171'}
                  strokeWidth="2.4"
                  style={{ transition: 'all 0.5s ease' }}
                />
                {showLabels && (
                  <text x={item.x} y="215" textAnchor="middle" fill={sweetened ? '#fff6d6' : '#fca5a5'} fontSize="14" fontWeight="800">
                    {item.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Upper beam of Noseh */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="190" y="38" width="260" height="48" rx="16" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2.2" filter="url(#softGlow)" />
            <line x1="320" y1="86" x2="320" y2="146" stroke="#fae09b" strokeWidth="2.5" />
            <line x1="320" y1="86" x2="465" y2="146" stroke="#fae09b" strokeWidth="2" />
            <line x1="320" y1="86" x2="175" y2="146" stroke="#fae09b" strokeWidth="2" />
            {showLabels && (
              <text x="320" y="67" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                נושא (תיקונים י׳–י״ב) — אור הממתק
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              המתקת הדינים בשורשם: עוטפים את הדין באור רחמים עד שהוא הופך לכלי של טוב
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 3 OT 3: VENAKEH TESHUVA ==================== */}
      {diagramId === 'p12-venakeh-teshuva' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* 12 rays converging into the 13th */}
          {Array.from({ length: 12 }).map((_, i) => {
            const xTop = 100 + i * 40;
            return (
              <line
                key={i}
                x1={xTop}
                y1="38"
                x2="320"
                y2="132"
                stroke="#fae09b"
                strokeWidth="1.6"
                opacity="0.6"
              />
            );
          })}

          {/* 13th Tikun: VeNakeh */}
          <rect x="230" y="114" width="180" height="46" rx="23" fill="rgba(255, 246, 214, 0.24)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="142" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
              תיקון י״ג — וְנַקֵּה
            </text>
          )}

          {/* Cleansing stream */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="304" y="160" width="32" height="62" rx="10" fill="url(#kavBeam)" opacity="0.85" />
          </g>

          {/* Renewed pure vessel */}
          <g opacity={activeStep >= 1 ? 1 : 0.35} style={{ transition: 'opacity 0.5s ease' }}>
            <circle
              cx="320"
              cy="262"
              r="46"
              fill={activeStep >= 2 ? 'rgba(255, 255, 255, 0.28)' : 'rgba(147, 197, 253, 0.16)'}
              stroke={activeStep >= 2 ? '#fff6d6' : '#93c5fd'}
              strokeWidth="2.8"
              filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            />
            {showLabels && (
              <text x="320" y="267" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
                {activeStep >= 2 ? 'טהור וזוהר מחדש' : 'התעוררות תשובה'}
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              תיקון ״וְנַקֵּה״ מאחד את י״ב התיקונים ומעניק כוח תשובה, סליחה והתחלה חדשה
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 4 OT 1: DIKNA TO ATZILUT ==================== */}
      {diagramId === 'p12-dikna-to-atzilut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top: Arich Anpin & Dikna */}
          <rect x="195" y="30" width="250" height="58" rx="16" fill="rgba(255, 246, 214, 0.2)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
              אריך אנפין וי״ג תיקוני הדיקנא
            </text>
          )}

          {/* Middle: Abba & Ima */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="360" y1="88" x2="430" y2="132" stroke="#fae09b" strokeWidth="2.6" />
            <line x1="280" y1="88" x2="210" y2="132" stroke="#7cb8e8" strokeWidth="2.6" />
            <rect x="355" y="134" width="150" height="58" rx="14" fill="rgba(250, 224, 155, 0.16)" stroke="#fae09b" strokeWidth="2.2" />
            <rect x="135" y="134" width="150" height="58" rx="14" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="430" y="168" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">אבא (חוכמה)</text>
                <text x="210" y="168" textAnchor="middle" fill="#7cb8e8" fontSize="14" fontWeight="800">אמא (בינה)</text>
              </g>
            )}
          </g>

          {/* Bottom: Zeir Anpin & Nukva */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="430" y1="192" x2="355" y2="236" stroke="#fae09b" strokeWidth="2.4" />
            <line x1="210" y1="192" x2="285" y2="236" stroke="#7cb8e8" strokeWidth="2.4" />
            <rect x="200" y="238" width="240" height="62" rx="16" fill="rgba(167, 243, 208, 0.14)" stroke="#a7f3d0" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="266" textAnchor="middle" fill="#a7f3d0" fontSize="14" fontWeight="800">זעיר אנפין ונוקבא</text>
                <text x="320" y="286" textAnchor="middle" fill="#cbd5e1" fontSize="11">השגחה והנהגת כל העולמות</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              כל עולם האצילות ניזון בשרשרת חיה מי״ג צינורות הדיקנא
            </text>
          )}
        </g>
      )}

      {/* ==================== P12 CH 4 OT 2: ZAKAN RACHAMIM ==================== */}
      {diagramId === 'p12-zakan-rachamim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer full-mercy aura */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="174" r="134" fill="rgba(250, 224, 155, 0.09)" stroke="#fae09b" strokeWidth="2" />
          </g>

          {/* Middle ring: all left sweetened into right */}
          <g opacity={activeStep >= 1 ? 1 : 0.24} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="174" r="96" fill="rgba(255, 246, 214, 0.14)" stroke="#fff6d6" strokeWidth="2.4" />
          </g>

          {/* Core */}
          <circle cx="320" cy="174" r="56" fill="rgba(255, 246, 214, 0.24)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="169" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">זקן רחמים</text>
              <text x="320" y="190" textAnchor="middle" fill="#fae09b" fontSize="11">כולו ימין וחסד</text>
              <text x="515" y="178" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700" opacity={activeStep >= 1 ? 1 : 0.25}>
                שלום וסבלנות
              </text>
              <text x="125" y="178" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700" opacity={activeStep >= 1 ? 1 : 0.25}>
                ללא דין קשה
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בשלמות י״ג התיקונים מתגלה אריך אנפין כ״זקן רחמים״ המאיר באהבה לכל הבריאה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P12 CH 4 OT 3: GATEWAY PART 13 ==================== */}
      {diagramId === 'p12-gateway-part13' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Part 12 Pillar (Right in RTL) */}
          <rect x="405" y="76" width="165" height="200" rx="18" fill="rgba(250, 224, 155, 0.15)" stroke="#fae09b" strokeWidth="2.4" />
          {showLabels && (
            <g>
              <text x="488" y="128" textAnchor="middle" fill="#fae09b" fontSize="15" fontWeight="800">חלק י״ב</text>
              <text x="488" y="156" textAnchor="middle" fill="#fff6d6" fontSize="12">י״ג תיקוני דיקנא</text>
              <text x="488" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="11">אור המזל</text>
              <text x="488" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="11">המתקת הדינים</text>
              <text x="488" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="11">זקן רחמים</text>
            </g>
          )}

          {/* Golden Gateway Arch */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 398 176 L 242 176" stroke="#fff6d6" strokeWidth="3.5" filter="url(#softGlow)" />
            <polygon points="242,176 258,166 258,186" fill="#fff6d6" />
            <rect x="274" y="124" width="92" height="36" rx="12" fill="rgba(15, 23, 42, 0.85)" stroke="#fae09b" strokeWidth="1.6" />
            {showLabels && (
              <text x="320" y="147" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="800">
                שפע המזל
              </text>
            )}
          </g>

          {/* Part 13 Pillar (Left in RTL) */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="70" y="76" width="165" height="200" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#93c5fd" strokeWidth="2.4" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="152" y="128" textAnchor="middle" fill="#93c5fd" fontSize="15" fontWeight="800">חלק י״ג</text>
                <text x="152" y="156" textAnchor="middle" fill="#fff6d6" fontSize="12">פרצופי אבא ואמא</text>
                <text x="152" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="11">חוכמה ובינה</text>
                <text x="152" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="11">זיווג תדיר</text>
                <text x="152" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="11">הולדת המוחין</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              משלמות דיקנא דאריך אנפין נפתח השער הישיר אל פרצופי אבא ואמא בחלק י״ג
            </text>
          )}
        </g>
      )}
    </>
  );
};
