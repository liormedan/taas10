import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part10DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part10Diagrams: React.FC<Part10DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P10 CH 1 OT 1: ATIK ROOT ==================== */}
      {diagramId === 'p10-atik-root' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Ein Sof & AK top horizon */}
          <ellipse cx="320" cy="48" rx="220" ry="26" fill="rgba(255, 246, 214, 0.14)" stroke="#fff6d6" strokeWidth="1.8" strokeDasharray="5 4" />
          {showLabels && (
            <text x="320" y="53" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="700">
              אור אין סוף ועולם אדם קדמון
            </text>
          )}

          {/* Step 2: Atik Yomin crown at summit of Atzilut */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="148" r="54" fill="rgba(250, 224, 155, 0.16)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
            <circle cx="320" cy="148" r="36" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="1.6" />
            <line x1="320" y1="74" x2="320" y2="94" stroke="url(#kavBeam)" strokeWidth="4" />
            {showLabels && (
              <g>
                <text x="320" y="144" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                  עתיק יומין
                </text>
                <text x="320" y="163" textAnchor="middle" fill="#fae09b" fontSize="11">
                  עתיקא קדישא • שורש הכתר
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Inner radiance flowing down to Atzilut */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="202" x2="320" y2="245" stroke="url(#kavBeam)" strokeWidth="3.5" />
            <line x1="286" y1="196" x2="175" y2="250" stroke="#fae09b" strokeWidth="1.8" strokeDasharray="4 4" />
            <line x1="354" y1="196" x2="465" y2="250" stroke="#fae09b" strokeWidth="1.8" strokeDasharray="4 4" />
            <rect x="115" y="250" width="410" height="62" rx="16" fill="rgba(124, 184, 232, 0.12)" stroke="#7cb8e8" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="320" y="278" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">
                  עולם האצילות (א״א, או״א, ז״א ונוקבא)
                </text>
                <text x="320" y="299" textAnchor="middle" fill="#93c5fd" fontSize="11">
                  מקבלים חיות ויציבות פנימית מעתיק יומין
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עתיק יומין — הפרצוף הראשון והפנימי ביותר בפסגת האצילות
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 1 OT 2: RADLA MYSTERY ==================== */}
      {diagramId === 'p10-radla-mystery' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Lower realm of comprehension */}
          <rect x="120" y="220" width="400" height="90" rx="16" fill="rgba(148, 163, 184, 0.12)" stroke="#7cb8e8" strokeWidth="2" />
          {showLabels && (
            <g>
              <text x="320" y="256" textAnchor="middle" fill="#cbd5e1" fontSize="14" fontWeight="700">
                מרחב ההשגה והגבול (פרצופים תחתונים)
              </text>
              <text x="320" y="280" textAnchor="middle" fill="#94a3b8" fontSize="11">
                כאן יש מדידה, הבחנה והשגה שכלית
              </text>
            </g>
          )}

          {/* Horizon line */}
          <line x1="90" y1="196" x2="550" y2="196" stroke="#fae09b" strokeWidth="1.5" strokeDasharray="6 5" opacity={activeStep >= 1 ? 0.9 : 0.3} />

          {/* Step 2: RADLA halo above comprehension */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="108" rx="185" ry="64" fill="rgba(255, 246, 214, 0.12)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
            <ellipse cx="320" cy="108" rx="125" ry="40" fill="rgba(250, 224, 155, 0.16)" stroke="#fae09b" strokeWidth="1.5" strokeDasharray="4 4" />
            {showLabels && (
              <g>
                <text x="320" y="102" textAnchor="middle" fill="#fff6d6" fontSize="17" fontWeight="800">
                  רדל״א — רישא דלא אתידע
                </text>
                <text x="320" y="124" textAnchor="middle" fill="#fae09b" fontSize="12">
                  ג״ר דעתיק הדבוקות באור אין סוף (מעל השגה)
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Gentle rays of faith descending */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            {[210, 265, 320, 375, 430].map((rx) => (
              <line key={rx} x1={rx} y1="168" x2={rx} y2="218" stroke="url(#kavBeam)" strokeWidth="2.5" />
            ))}
            {showLabels && (
              <text x="320" y="191" textAnchor="middle" fill="#fff6d6" fontSize="11" fontWeight="700">
                הארת אמונה וביטחון היורדת מן הנעלם אל הגלוי
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              רדל״א אינו "חשוך" — הוא נעלם מרוב בהירות ואחדות עם אין סוף
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 1 OT 3: BRIDGE AK -> ATZILUT ==================== */}
      {diagramId === 'p10-bridge-ak-atzilut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Adam Kadmon (right side in RTL flow) */}
          <rect x="445" y="72" width="150" height="190" rx="18" fill="rgba(255, 246, 214, 0.14)" stroke="#fff6d6" strokeWidth="2.4" />
          {showLabels && (
            <g>
              <text x="520" y="135" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                עולם א״ק
              </text>
              <text x="520" y="158" textAnchor="middle" fill="#fae09b" fontSize="11">
                אדם קדמון
              </text>
              <text x="520" y="180" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                שורש מ״ה וב״ן
              </text>
            </g>
          )}

          {/* Step 2: Atik Yomin Bridge (center) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 442 150 Q 320 90 198 150" fill="none" stroke="#fae09b" strokeWidth="4" filter="url(#softGlow)" />
            <path d="M 442 186 Q 320 242 198 186" fill="none" stroke="#fae09b" strokeWidth="2.5" strokeDasharray="5 4" />
            <rect x="242" y="122" width="156" height="90" rx="18" fill="rgba(250, 224, 155, 0.2)" stroke="#fae09b" strokeWidth="2.6" />
            {showLabels && (
              <g>
                <text x="320" y="158" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                  עתיק יומין
                </text>
                <text x="320" y="180" textAnchor="middle" fill="#fae09b" fontSize="11">
                  הממוצע והגשר החי
                </text>
              </g>
            )}
          </g>

          {/* Step 3: World of Atzilut (left side in RTL flow) */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="45" y="72" width="150" height="190" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="120" y="135" textAnchor="middle" fill="#93c5fd" fontSize="15" fontWeight="800">
                  עולם האצילות
                </text>
                <text x="120" y="158" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  עולם התיקון
                </text>
                <text x="120" y="180" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  שפע מדויק ומאוזן
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="325" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עתיק יומין מחבר בין סוף א״ק לראש האצילות — בלי נתק ובלי קפיצה
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 2 OT 1: KETER SPLIT ==================== */}
      {diagramId === 'p10-keter-split' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Keter de-Atzilut unified root at top */}
          <rect x="200" y="34" width="240" height="58" rx="16" fill="rgba(255, 246, 214, 0.16)" stroke="#fff6d6" strokeWidth="2.4" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="61" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                כתר דאצילות בשורשו
              </text>
              <text x="320" y="79" textAnchor="middle" fill="#fae09b" fontSize="11">
                מתחלק לשני פרצופים משלימים
              </text>
            </g>
          )}

          {/* Step 2: Right branch — Atik Yomin (facing upward / inner) */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 355 92 L 455 148" stroke="#fae09b" strokeWidth="2.6" />
            <rect x="355" y="148" width="210" height="132" rx="18" fill="rgba(250, 224, 155, 0.16)" stroke="#fae09b" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="460" y="182" textAnchor="middle" fill="#fff6d6" fontSize="16" fontWeight="800">
                  עתיק יומין
                </text>
                <text x="460" y="206" textAnchor="middle" fill="#fae09b" fontSize="12">
                  פנימיות הכתר
                </text>
                <text x="460" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  פונה מעלה — דבוק בא״ק ובאין סוף
                </text>
                <text x="460" y="254" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  שומר על טהרת המקור
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Left branch — Arich Anpin (facing downward / outer) */}
          <g opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 285 92 L 185 148" stroke="#7cb8e8" strokeWidth="2.6" />
            <rect x="75" y="148" width="210" height="132" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="180" y="182" textAnchor="middle" fill="#93c5fd" fontSize="16" fontWeight="800">
                  אריך אנפין
                </text>
                <text x="180" y="206" textAnchor="middle" fill="#7cb8e8" fontSize="12">
                  חיצוניות הכתר והנהגתו
                </text>
                <text x="180" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  פונה מטה — מנהיג את כל אצילות
                </text>
                <text x="180" y="254" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  מנגיש את אור עתיק ברחמים
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="336" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              שני פרצופים לכתר אחד: חיבור נסתר למעלה והנהגה אוהבת למטה
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 2 OT 2: ARICH ANPIN ROLE ==================== */}
      {diagramId === 'p10-arich-anpin-role' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Central Arich Anpin pillar */}
          <rect x="245" y="38" width="150" height="270" rx="22" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="76" textAnchor="middle" fill="#fff6d6" fontSize="16" fontWeight="800">
                אריך אנפין
              </text>
              <text x="320" y="98" textAnchor="middle" fill="#93c5fd" fontSize="11">
                הכתר המנהיג בפועל
              </text>
              <text x="320" y="182" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                עמוד השפע
              </text>
              <text x="320" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                והרחמים של אצילות
              </text>
            </g>
          )}

          {/* Step 2: Abba & Ima receiving from upper part */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="395" y1="115" x2="455" y2="115" stroke="#fae09b" strokeWidth="2.4" />
            <line x1="245" y1="115" x2="185" y2="115" stroke="#fae09b" strokeWidth="2.4" />
            <rect x="455" y="78" width="135" height="74" rx="14" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2" />
            <rect x="50" y="78" width="135" height="74" rx="14" fill="rgba(165, 180, 252, 0.14)" stroke="#a5b4fc" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="522" y="111" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                  אבא (חכמה)
                </text>
                <text x="522" y="131" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  יונק מראש א״א
                </text>
                <text x="117" y="111" textAnchor="middle" fill="#a5b4fc" fontSize="14" fontWeight="800">
                  אמא (בינה)
                </text>
                <text x="117" y="131" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  יונקת מראש א״א
                </text>
              </g>
            )}
          </g>

          {/* Step 3: ZA & Nukva receiving from lower part */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="395" y1="245" x2="455" y2="245" stroke="#7cb8e8" strokeWidth="2.4" />
            <line x1="245" y1="245" x2="185" y2="245" stroke="#7cb8e8" strokeWidth="2.4" />
            <rect x="455" y="208" width="135" height="74" rx="14" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2" />
            <rect x="50" y="208" width="135" height="74" rx="14" fill="rgba(244, 114, 182, 0.14)" stroke="#f472b6" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="522" y="241" textAnchor="middle" fill="#93c5fd" fontSize="14" fontWeight="800">
                  זעיר אנפין
                </text>
                <text x="522" y="261" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  יונק מגוף א״א
                </text>
                <text x="117" y="241" textAnchor="middle" fill="#f9a8d4" fontSize="14" fontWeight="800">
                  נוקבא (מלכות)
                </text>
                <text x="117" y="261" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  יונקת מרגלי א״א
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              כל פרצופי עולם האצילות יונקים את חיותם ותיקונם מאריך אנפין
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 2 OT 3: ERECH APAYIM ==================== */}
      {diagramId === 'p10-erech-apayim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Fragile lower vessel / seedling */}
          <rect x="235" y="228" width="170" height="76" rx="16" fill="rgba(148, 163, 184, 0.14)" stroke="#94a3b8" strokeWidth="2" />
          {showLabels && (
            <g>
              <text x="320" y="260" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">
                כלים ועולמות בצמיחה
              </text>
              <text x="320" y="282" textAnchor="middle" fill="#94a3b8" fontSize="11">
                זקוקים לסבלנות ורחמים
              </text>
            </g>
          )}

          {/* Step 2: Wide waves of Erech Apayim mercy */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 110 130 Q 320 45 530 130" fill="none" stroke="#fae09b" strokeWidth="3.2" filter="url(#softGlow)" />
            <path d="M 145 165 Q 320 90 495 165" fill="none" stroke="#7cb8e8" strokeWidth="2.6" />
            <path d="M 180 200 Q 320 135 460 200" fill="none" stroke="#a5b4fc" strokeWidth="2" strokeDasharray="5 4" />
            {showLabels && (
              <g>
                <text x="320" y="72" textAnchor="middle" fill="#fff6d6" fontSize="16" fontWeight="800">
                  אריכות אפיים — כולו רחמים
                </text>
                <text x="320" y="114" textAnchor="middle" fill="#fae09b" fontSize="12">
                  הנהגה רחבה וסבלנית המרככת כל דין
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Stable growth glow */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="266" r="102" fill="none" stroke="#fae09b" strokeWidth="1.8" strokeDasharray="6 5" />
            {showLabels && (
              <text x="320" y="176" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">
                תיקון בטוח והדרגתי ללא שבירה
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מידת אריכות האפיים מעניקה לעולמות מרחב, זמן וכוח להשתלם
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 3 OT 1: ZAT DE-ATIK IN AA ==================== */}
      {diagramId === 'p10-zat-in-aa' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer frame: Arich Anpin */}
          <rect x="200" y="102" width="240" height="218" rx="22" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.8" />

          {/* Step 1: GAR de-Atik (RADLA) above AA */}
          <ellipse cx="320" cy="58" rx="110" ry="30" fill="rgba(255, 246, 214, 0.16)" stroke="#fff6d6" strokeWidth="2.2" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="55" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                ג״ר דעתיק (רדל״א)
              </text>
              <text x="320" y="72" textAnchor="middle" fill="#fae09b" fontSize="10.5">
                נשארות מעל ראש אריך אנפין
              </text>
            </g>
          )}

          {/* Step 2: ZAT de-Atik entering inside AA */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="252" y="118" width="136" height="186" rx="16" fill="rgba(250, 224, 155, 0.22)" stroke="#fae09b" strokeWidth="2.4" filter="url(#softGlow)" />
            <line x1="320" y1="88" x2="320" y2="118" stroke="url(#kavBeam)" strokeWidth="4" />
            {showLabels && (
              <g>
                <text x="320" y="150" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                  ז״ת דעתיק
                </text>
                <text x="320" y="170" textAnchor="middle" fill="#fae09b" fontSize="11">
                  מתלבשות בפנימיות א״א
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Head to feet markers */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { y: 132, lbl: 'ראש א״א' },
              { y: 212, lbl: 'תוך א״א' },
              { y: 290, lbl: 'רגלי א״א' },
            ].map((row) => (
              <g key={row.lbl}>
                <line x1="165" y1={row.y} x2="245" y2={row.y} stroke="#fae09b" strokeWidth="1.6" strokeDasharray="4 3" />
                {showLabels && (
                  <text x="112" y={row.y + 4} textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">
                    {row.lbl}
                  </text>
                )}
              </g>
            ))}
            {showLabels && (
              <text x="528" y="216" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">
                מעטפת אריך אנפין
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ז״ת דעתיק מתלבשות בכל פרצוף אריך אנפין — מראשו ועד סוף רגליו
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 3 OT 2: INNER SOUL OF AA ==================== */}
      {diagramId === 'p10-inner-soul-aa' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Inner core — Atik as Soul */}
          <circle cx="320" cy="175" r="56" fill="rgba(255, 246, 214, 0.24)" stroke="#fff6d6" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="170" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                עתיק יומין
              </text>
              <text x="320" y="190" textAnchor="middle" fill="#fae09b" fontSize="11">
                נשמה ופנימיות
              </text>
            </g>
          )}

          {/* Step 2: Outer vessel — Arich Anpin as Body/Garment */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="175" r="106" fill="rgba(124, 184, 232, 0.12)" stroke="#7cb8e8" strokeWidth="3" />
            {showLabels && (
              <text x="320" y="96" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="800">
                אריך אנפין — הגוף והלבוש המאיר
              </text>
            )}
          </g>

          {/* Step 3: Harmonious radiation outward */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="175" r="142" fill="none" stroke="#fae09b" strokeWidth="1.6" strokeDasharray="6 6" />
            {[
              { x1: 428, y1: 175, x2: 500, y2: 175 },
              { x1: 212, y1: 175, x2: 140, y2: 175 },
              { x1: 396, y1: 100, x2: 446, y2: 64 },
              { x1: 244, y1: 100, x2: 194, y2: 64 },
              { x1: 396, y1: 250, x2: 446, y2: 286 },
              { x1: 244, y1: 250, x2: 194, y2: 286 },
            ].map((ray, idx) => (
              <line key={idx} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} stroke="#fae09b" strokeWidth="2.2" />
            ))}
            {showLabels && (
              <text x="320" y="299" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
                הקרנה משותפת של פנימיות וחיצוניות
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עתיק הוא הנשמה ואריך אנפין הוא הגוף — הרמוניה אחת שלמה
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 3 OT 3: MERCY EVERY LEVEL ==================== */}
      {diagramId === 'p10-mercy-every-level' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Full-height Atik inside AA spine on the right */}
          <rect x="445" y="42" width="120" height="270" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
          <rect x="472" y="56" width="66" height="242" rx="12" fill="rgba(250, 224, 155, 0.22)" stroke="#fae09b" strokeWidth="2" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="505" y="168" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
                ז״ת דעתיק
              </text>
              <text x="505" y="188" textAnchor="middle" fill="#fae09b" fontSize="11">
                בתוך א״א
              </text>
            </g>
          )}

          {/* Step 2: Four levels of Atzilut aligned alongside */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { name: 'אבא (חכמה)', y: 52, c: '#fae09b' },
              { name: 'אמא (בינה)', y: 118, c: '#a5b4fc' },
              { name: 'זעיר אנפין', y: 184, c: '#7cb8e8' },
              { name: 'נוקבא (מלכות)', y: 250, c: '#f472b6' },
            ].map((lvl) => (
              <g key={lvl.name}>
                <rect x="95" y={lvl.y} width="235" height="52" rx="12" fill="rgba(255,255,255,0.06)" stroke={lvl.c} strokeWidth="2" />
                {showLabels && (
                  <text x="212" y={lvl.y + 31} textAnchor="middle" fill={lvl.c} fontSize="14" fontWeight="700">
                    {lvl.name}
                  </text>
                )}
              </g>
            ))}
          </g>

          {/* Step 3: Horizontal mercy beams connecting every single level */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            {[78, 144, 210, 276].map((yPos) => (
              <line key={yPos} x1="445" y1={yPos} x2="332" y2={yPos} stroke="#fae09b" strokeWidth="2.8" strokeDasharray="6 4" />
            ))}
            {showLabels && (
              <text x="388" y="38" textAnchor="middle" fill="#fae09b" fontSize="11" fontWeight="700">
                ליווי רחמים
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              הנהגת הרחמים הפנימית של עתיק וא״א מלווה כל מדרגה עד סוף האצילות
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 4 OT 1: ATZILUT FOUNDATION ==================== */}
      {diagramId === 'p10-atzilut-foundation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Arch keystone — Atik & AA */}
          <rect x="215" y="42" width="210" height="68" rx="18" fill="rgba(250, 224, 155, 0.22)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="72" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                עתיק ואריך אנפין
              </text>
              <text x="320" y="92" textAnchor="middle" fill="#fae09b" fontSize="11">
                אבן הראשה ויסוד הכתר
              </text>
            </g>
          )}

          {/* Step 2: Three lines / Partzufim resting beneath */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="255" y1="110" x2="150" y2="162" stroke="#a5b4fc" strokeWidth="2.4" />
            <line x1="320" y1="110" x2="320" y2="162" stroke="#7cb8e8" strokeWidth="2.6" />
            <line x1="385" y1="110" x2="490" y2="162" stroke="#fae09b" strokeWidth="2.4" />

            <rect x="420" y="162" width="140" height="68" rx="14" fill="rgba(250, 224, 155, 0.12)" stroke="#fae09b" strokeWidth="2" />
            <rect x="250" y="162" width="140" height="68" rx="14" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2" />
            <rect x="80" y="162" width="140" height="68" rx="14" fill="rgba(165, 180, 252, 0.12)" stroke="#a5b4fc" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="490" y="201" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="700">
                  אבא (ימין)
                </text>
                <text x="320" y="201" textAnchor="middle" fill="#93c5fd" fontSize="14" fontWeight="700">
                  ז״א ונוקבא (אמצע)
                </text>
                <text x="150" y="201" textAnchor="middle" fill="#a5b4fc" fontSize="14" fontWeight="700">
                  אמא (שמאל)
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Stable base radiating to BIYA */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="110" y="256" width="420" height="54" rx="14" fill="rgba(56, 189, 248, 0.12)" stroke="#38bdf8" strokeWidth="2" />
            {showLabels && (
              <text x="320" y="288" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">
                עולם אצילות יציב ובלתי שביר — מאיר לעולמות בי״ע
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              כל פרצופי האצילות עומדים ביציבות נצחית על עתיק ואריך אנפין
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 4 OT 2: EIN SOF ANCHOR ==================== */}
      {diagramId === 'p10-ein-sof-anchor' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Ein Sof infinite top arc */}
          <path d="M 80 78 Q 320 12 560 78" fill="none" stroke="#fff6d6" strokeWidth="3.5" filter="url(#softGlow)" />
          {showLabels && (
            <text x="320" y="42" textAnchor="middle" fill="#fff6d6" fontSize="16" fontWeight="800">
              אור אין סוף ברוך הוא
            </text>
          )}

          {/* Step 2: Continuous protected conduit through Radla -> Atik -> AA */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="54" x2="320" y2="275" stroke="url(#kavBeam)" strokeWidth="6" />
            <rect x="220" y="96" width="200" height="44" rx="12" fill="rgba(255, 246, 214, 0.18)" stroke="#fff6d6" strokeWidth="2" />
            <rect x="200" y="158" width="240" height="44" rx="12" fill="rgba(250, 224, 155, 0.18)" stroke="#fae09b" strokeWidth="2" />
            <rect x="180" y="220" width="280" height="44" rx="12" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="320" y="123" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
                  רדל״א (שורש נעלם)
                </text>
                <text x="320" y="185" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="800">
                  עתיק יומין (גשר פנימי)
                </text>
                <text x="320" y="247" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="800">
                  אריך אנפין ואצילות
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Bidirectional flow — Shefa down & MAN up */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="510" y1="100" x2="510" y2="262" stroke="#fae09b" strokeWidth="2.4" strokeDasharray="5 4" />
            <line x1="130" y1="262" x2="130" y2="100" stroke="#a5b4fc" strokeWidth="2.4" strokeDasharray="5 4" />
            {showLabels && (
              <g>
                <text x="510" y="286" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                  שפע יורד מטה
                </text>
                <text x="130" y="286" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">
                  עליית מ״ן מעלה
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              קשר חי ובלתי פוסק עם אור אין סוף — עוגן היציבות והתקווה של הבריאה
            </text>
          )}
        </g>
      )}

      {/* ==================== P10 CH 4 OT 3: GATEWAY PART 11 ==================== */}
      {diagramId === 'p10-gateway-part11' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Completed Part 10 (right box) */}
          <rect x="420" y="88" width="175" height="175" rx="18" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2.2" />
          {showLabels && (
            <g>
              <text x="507" y="132" textAnchor="middle" fill="#fae09b" fontSize="15" fontWeight="800">
                חלק י׳ (הושלם)
              </text>
              <text x="507" y="160" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                עתיק ורדל״א
              </text>
              <text x="507" y="184" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                אריך אנפין
              </text>
              <text x="507" y="208" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                התלבשות ז״ת דעתיק
              </text>
            </g>
          )}

          {/* Step 2: Golden Archway / Gateway (center) */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 270 263 L 270 142 A 50 50 0 0 1 370 142 L 370 263 Z" fill="rgba(255, 246, 214, 0.16)" stroke="#fff6d6" strokeWidth="2.8" filter="url(#softGlow)" />
            <line x1="418" y1="175" x2="374" y2="175" stroke="#fae09b" strokeWidth="2.6" />
            <line x1="266" y1="175" x2="222" y2="175" stroke="#7cb8e8" strokeWidth="2.6" />
            {showLabels && (
              <g>
                <text x="320" y="172" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                  השער
                </text>
                <text x="320" y="194" textAnchor="middle" fill="#fae09b" fontSize="12">
                  לחלק י״א
                </text>
              </g>
            )}
          </g>

          {/* Step 3: Preview of Part 11 — Reisha de-AA (left box) */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="45" y="88" width="175" height="175" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="132" y="132" textAnchor="middle" fill="#93c5fd" fontSize="15" fontWeight="800">
                  חלק י״א
                </text>
                <text x="132" y="160" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  גלגלתא דא״א
                </text>
                <text x="132" y="184" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  מוחא סתימאה
                </text>
                <text x="132" y="208" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  י״ג תיקוני דיקנא
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="332" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ממפת עתיק ואריך אנפין — אל תיקוני רישא דא״א ושורש י״ג מידות הרחמים
            </text>
          )}
        </g>
      )}
    </>
  );
};
