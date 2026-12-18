import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part14DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part14Diagrams: React.FC<Part14DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P14 CH 1 OT 1: YISSUT ESSENCE ==================== */}
      {diagramId === 'p14-yissut-essence' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top Tier: Abba & Imma Ila'in (GAR) */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="130" y="28" width="380" height="78" rx="16" fill="rgba(255,246,214,0.12)" stroke="#fff6d6" strokeWidth="2.2" />
            <circle cx="420" cy="67" r="22" fill="rgba(250,224,155,0.22)" stroke="#fae09b" strokeWidth="1.8" />
            <circle cx="220" cy="67" r="22" fill="rgba(165,180,252,0.22)" stroke="#a5b4fc" strokeWidth="1.8" />
            {showLabels && (
              <g>
                <text x="320" y="56" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">או״א עילאין (ג״ר)</text>
                <text x="320" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">חכמה ובינה מופשטות</text>
              </g>
            )}
          </g>

          {/* Middle Tier: YISSUT (ZAT) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="106" x2="320" y2="138" stroke="url(#kavBeam)" strokeWidth="4" />
            <rect x="155" y="138" width="330" height="84" rx="16" fill="rgba(244,197,83,0.16)" stroke="#f4c553" strokeWidth="2.5" filter="url(#softGlow)" />
            <rect x="335" y="152" width="132" height="56" rx="12" fill="rgba(250,224,155,0.14)" stroke="#fae09b" strokeWidth="1.5" />
            <rect x="173" y="152" width="132" height="56" rx="12" fill="rgba(124,184,232,0.14)" stroke="#7cb8e8" strokeWidth="1.5" />
            {showLabels && (
              <g>
                <text x="401" y="176" textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">ישראל סבא</text>
                <text x="401" y="196" textAnchor="middle" fill="#e2e8f0" fontSize="11">ז״ת דחכמה</text>
                <text x="239" y="176" textAnchor="middle" fill="#93c5fd" fontSize="13.5" fontWeight="800">תבונה</text>
                <text x="239" y="196" textAnchor="middle" fill="#e2e8f0" fontSize="11">ז״ת דבינה</text>
              </g>
            )}
          </g>

          {/* Bottom Tier: Zeir Anpin */}
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="222" x2="320" y2="256" stroke="url(#kavBeam)" strokeWidth="4" />
            <polygon points="320,262 312,250 328,250" fill="#fae09b" />
            <rect x="210" y="264" width="220" height="56" rx="14" fill="rgba(96,165,250,0.14)" stroke="#7cb8e8" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="288" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">זעיר אנפין (ז״א)</text>
                <text x="320" y="307" textAnchor="middle" fill="#cbd5e1" fontSize="11">מקבל השפע מישסו״ת</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ישסו״ת — ז״ת של חכמה ובינה המשמשים צינור ישיר אל זעיר אנפין
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 1 OT 2: BRIDGE MIND HEART ==================== */}
      {diagramId === 'p14-bridge-mind-heart' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right Pillar: Abstract Intellect (Abba & Imma) */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="440" y="88" width="155" height="170" rx="18" fill="rgba(255,246,214,0.14)" stroke="#fff6d6" strokeWidth="2.3" />
            <circle cx="517" cy="144" r="28" fill="rgba(255,246,214,0.18)" stroke="#fae09b" strokeWidth="1.8" />
            {showLabels && (
              <g>
                <text x="517" y="149" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">שכל מופשט</text>
                <text x="517" y="205" textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">או״א עילאין</text>
                <text x="517" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="11">גבוה מהמידות</text>
              </g>
            )}
          </g>

          {/* Left Pillar: Emotions & Middot (ZA) */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="45" y="88" width="155" height="170" rx="18" fill="rgba(96,165,250,0.14)" stroke="#7cb8e8" strokeWidth="2.3" />
            <circle cx="122" cy="144" r="28" fill="rgba(124,184,232,0.18)" stroke="#93c5fd" strokeWidth="1.8" />
            {showLabels && (
              <g>
                <text x="122" y="149" textAnchor="middle" fill="#cde5ff" fontSize="13" fontWeight="800">רגש ומידות</text>
                <text x="122" y="205" textAnchor="middle" fill="#93c5fd" fontSize="13.5" fontWeight="800">זעיר אנפין</text>
                <text x="122" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="11">זקוק לתרגום חי</text>
              </g>
            )}
          </g>

          {/* Center Bridge: YISSUT */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 440 165 Q 320 95 200 165" fill="none" stroke="#f4c553" strokeWidth="4" filter="url(#softGlow)" />
            <rect x="238" y="136" width="164" height="74" rx="16" fill="rgba(244,197,83,0.22)" stroke="#fae09b" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="320" y="168" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">גשר ישסו״ת</text>
                <text x="320" y="191" textAnchor="middle" fill="#fae2a2" fontSize="11.5">ממוצע דו-לשוני</text>
              </g>
            )}
          </g>

          {/* Harmonic Flow Particles */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="436" y1="173" x2="404" y2="173" stroke="#fae09b" strokeWidth="3.5" />
            <line x1="236" y1="173" x2="204" y2="173" stroke="#7cb8e8" strokeWidth="3.5" />
            <polygon points="200,173 212,166 212,180" fill="#7cb8e8" />
            {showLabels && (
              <text x="320" y="246" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">
                תרגום האור העליון לשפה חמה שהלב מסוגל לקלוט
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              בלי תווך יש נתק או הצפה — ישסו״ת מחברים את שני הקצוות בשלום
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 1 OT 3: YISSUT HALBASHA ==================== */}
      {diagramId === 'p14-yissut-halbasha' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Spine of Arich Anpin */}
          <rect x="255" y="34" width="130" height="278" rx="20" fill="rgba(255,255,255,0.06)" stroke="#94a3b8" strokeWidth="2" />
          {/* Horizontal Boundaries: Chazeh & Tabur */}
          <line x1="150" y1="126" x2="490" y2="126" stroke="#fae09b" strokeWidth="2" strokeDasharray="6 5" />
          <line x1="150" y1="222" x2="490" y2="222" stroke="#7cb8e8" strokeWidth="2" strokeDasharray="6 5" />

          {/* Above Chazeh: Abba & Imma */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="267" y="44" width="106" height="74" rx="12" fill="rgba(255,246,214,0.18)" stroke="#fff6d6" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="320" y="76" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">או״א עילאין</text>
                <text x="320" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">חסדים מכוסים</text>
                <text x="545" y="130" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">קו החזה</text>
              </g>
            )}
          </g>

          {/* Chazeh to Tabur: YISSUT Halbasha */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="235" y="134" width="170" height="80" rx="14" fill="rgba(244,197,83,0.22)" stroke="#f4c553" strokeWidth="2.6" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="320" y="168" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">הלבשת ישסו״ת</text>
                <text x="320" y="191" textAnchor="middle" fill="#fae2a2" fontSize="11.5">חסדים מגולים וריכוך</text>
                <text x="545" y="226" textAnchor="middle" fill="#7cb8e8" fontSize="12" fontWeight="700">קו הטבור</text>
              </g>
            )}
          </g>

          {/* Below Tabur: ZA */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="267" y="232" width="106" height="70" rx="12" fill="rgba(111,178,247,0.2)" stroke="#7cb8e8" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="263" textAnchor="middle" fill="#cde5ff" fontSize="13.5" fontWeight="800">זעיר אנפין</text>
                <text x="320" y="283" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">אור מרוכך ומדוד</text>
                <text x="95" y="178" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">גוף אריך אנפין</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ישסו״ת מתלבשים מחזה א״א ועד טבורו — האהיל המרכך אל זעיר אנפין
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 2 OT 1: MAN RECEPTION ==================== */}
      {diagramId === 'p14-man-reception' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Lower World / ZA Source of MAN */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="180" y="255" width="280" height="58" rx="14" fill="rgba(96,165,250,0.15)" stroke="#7cb8e8" strokeWidth="2.2" />
            {/* Rising sparks */}
            <circle cx="250" cy="222" r="6" fill="#93c5fd" filter="url(#softGlow)" />
            <circle cx="320" cy="212" r="8" fill="#fae09b" filter="url(#softGlow)" />
            <circle cx="390" cy="222" r="6" fill="#93c5fd" filter="url(#softGlow)" />
            <line x1="320" y1="252" x2="320" y2="178" stroke="#93c5fd" strokeWidth="3" strokeDasharray="5 4" />
            <polygon points="320,170 312,184 328,184" fill="#fae09b" />
            {showLabels && (
              <g>
                <text x="320" y="281" textAnchor="middle" fill="#cde5ff" fontSize="13.5" fontWeight="800">ז״א והתחתונים מעלים מ״ן</text>
                <text x="320" y="301" textAnchor="middle" fill="#cbd5e1" fontSize="11">השתוקקות, תפילה ובירורים</text>
              </g>
            )}
          </g>

          {/* YISSUT Cup Receiving MAN */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 195 100 Q 320 185 445 100" fill="rgba(244,197,83,0.16)" stroke="#f4c553" strokeWidth="3" filter="url(#softGlow)" />
            <ellipse cx="320" cy="100" rx="125" ry="26" fill="rgba(250,224,155,0.18)" stroke="#fae09b" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="320" y="105" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">ישסו״ת — לב קשוב</text>
                <text x="320" y="148" textAnchor="middle" fill="#fae2a2" fontSize="11.5">קולטים את החיסרון</text>
              </g>
            )}
          </g>

          {/* Awakening Upward Pulse */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="72" x2="320" y2="32" stroke="url(#kavBeam)" strokeWidth="4" />
            <polygon points="320,24 311,38 329,38" fill="#fff6d6" />
            {showLabels && (
              <text x="480" y="54" textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="700">מוכנים לעלייה!</text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              קליטת מ״ן בישסו״ת — החיסרון של התחתון הופך למנוע הצמיחה העליון
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 2 OT 2: ALIYAT YISSUT ==================== */}
      {diagramId === 'p14-aliyat-yissut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top Destination: Abba & Imma Ila'in */}
          <rect x="145" y="32" width="350" height="86" rx="18" fill="rgba(255,246,214,0.14)" stroke="#fff6d6" strokeWidth="2.4" />
          {showLabels && (
            <g>
              <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">מקום או״א עילאין (אור החכמה)</text>
              <text x="320" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">מקור החכמה השלמה</text>
            </g>
          )}

          {/* Original Position of YISSUT (Ghost outline) */}
          <rect x="200" y="218" width="240" height="72" rx="14" fill="rgba(244,197,83,0.06)" stroke="#f4c553" strokeWidth="1.8" strokeDasharray="6 5" />
          {showLabels && (
            <text x="320" y="259" textAnchor="middle" fill="#94a3b8" fontSize="12">מקום ישסו״ת הקבוע</text>
          )}

          {/* Ascending YISSUT */}
          <g
            transform={activeStep === 0 ? 'translate(0, 0)' : 'translate(0, -110)'}
            style={{ transition: 'transform 0.6s ease' }}
          >
            <rect x="210" y="226" width="220" height="56" rx="14" fill="rgba(244,197,83,0.24)" stroke="#fae09b" strokeWidth="2.4" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="259" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">ישסו״ת + מ״ן</text>
            )}
          </g>

          {/* Upward Arrows */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="170" y1="240" x2="170" y2="140" stroke="#fae09b" strokeWidth="3" />
            <polygon points="170,132 163,146 177,146" fill="#fae09b" />
            <line x1="470" y1="240" x2="470" y2="140" stroke="#fae09b" strokeWidth="3" />
            <polygon points="470,132 463,146 477,146" fill="#fae09b" />
          </g>

          {/* Chochma Radiance on Step 3 */}
          <g opacity={activeStep >= 2 ? 1 : 0} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="112" rx="165" ry="48" fill="none" stroke="#fff6d6" strokeWidth="2.5" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="314" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="800">
                זיווג פנים בפנים — קבלת אור חכמה חדש עבור ז״א!
              </text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עליית ישסו״ת לאו״א עילאין — התאחדות עם המקור לשאיבת אור החכמה
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 2 OT 3: RETURN FLOW ZA ==================== */}
      {diagramId === 'p14-return-flow-za' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top: Return from Abba & Imma */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="195" y="34" width="250" height="66" rx="16" fill="rgba(250,224,155,0.2)" stroke="#fae09b" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">ישסו״ת חוזרים למקומם</text>
                <text x="320" y="84" textAnchor="middle" fill="#fae2a2" fontSize="11">נושאים את אור החכמה</text>
              </g>
            )}
          </g>

          {/* Middle: Chochma Clothed in Chasadim */}
          <g opacity={activeStep >= 1 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="100" x2="320" y2="132" stroke="url(#kavBeam)" strokeWidth="4" />
            <ellipse cx="320" cy="178" rx="135" ry="44" fill="rgba(124,184,232,0.22)" stroke="#7cb8e8" strokeWidth="2.8" filter="url(#softGlow)" />
            <ellipse cx="320" cy="178" rx="76" ry="24" fill="rgba(255,246,214,0.3)" stroke="#fff6d6" strokeWidth="2" />
            {showLabels && (
              <g>
                <text x="320" y="182" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">אור חכמה</text>
                <text x="515" y="182" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">מעטפת חסדים</text>
              </g>
            )}
          </g>

          {/* Bottom: Safe Arrival into ZA */}
          <g opacity={activeStep >= 2 ? 1 : 0.18} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="222" x2="320" y2="254" stroke="#7cb8e8" strokeWidth="4" />
            <polygon points="320,262 312,248 328,248" fill="#7cb8e8" />
            <rect x="195" y="264" width="250" height="58" rx="14" fill="rgba(111,178,247,0.18)" stroke="#93c5fd" strokeWidth="2.4" />
            {showLabels && (
              <g>
                <text x="320" y="290" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">זעיר אנפין מקבל בשלום</text>
                <text x="320" y="309" textAnchor="middle" fill="#cbd5e1" fontSize="11">חכמה מלובשת בחסדים</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חכמה מאירה בעולם התיקון רק כשהיא עטופה באור של חסדים
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 3 OT 1: MOCHIN GADLUT BIRTH ==================== */}
      {diagramId === 'p14-mochin-gadlut-birth' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer ZA Silhouette */}
          <rect x="175" y="32" width="290" height="288" rx="22" fill="rgba(255,255,255,0.05)" stroke="#7cb8e8" strokeWidth="2" />

          {/* Step 1: Katnut base */}
          <g opacity={activeStep >= 0 ? 1 : 0.3} style={{ transition: 'opacity 0.5s ease' }}>
            {showLabels && (
              <text x="540" y="176" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="700">קומת ז״א</text>
            )}
          </g>

          {/* Step 2: ChaBaD Triangle (Head) */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <polygon points="320,136 230,68 410,68" fill="rgba(255,246,214,0.14)" stroke="#fae09b" strokeWidth="2.2" />
            <circle cx="405" cy="70" r="24" fill="rgba(255,246,214,0.22)" stroke="#fff6d6" strokeWidth="2" />
            <circle cx="235" cy="70" r="24" fill="rgba(165,180,252,0.22)" stroke="#a5b4fc" strokeWidth="2" />
            <circle cx="320" cy="134" r="24" fill="rgba(244,197,83,0.28)" stroke="#f4c553" strokeWidth="2.2" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="405" y="75" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="800">חכמה</text>
                <text x="235" y="75" textAnchor="middle" fill="#e0e7ff" fontSize="12.5" fontWeight="800">בינה</text>
                <text x="320" y="139" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="800">דעת</text>
                <text x="100" y="96" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="800">מוחין (חב״ד)</text>
              </g>
            )}
          </g>

          {/* Step 3: ChaGaT Triangle (Heart/Middot) */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="158" x2="320" y2="205" stroke="url(#kavBeam)" strokeWidth="4" />
            <polygon points="320,286 230,218 410,218" fill="rgba(124,184,232,0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
            <circle cx="405" cy="218" r="24" fill="rgba(250,224,155,0.2)" stroke="#fae09b" strokeWidth="2" />
            <circle cx="235" cy="218" r="24" fill="rgba(165,180,252,0.2)" stroke="#a5b4fc" strokeWidth="2" />
            <circle cx="320" cy="284" r="24" fill="rgba(111,178,247,0.26)" stroke="#93c5fd" strokeWidth="2.2" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="405" y="223" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="800">חסד</text>
                <text x="235" y="223" textAnchor="middle" fill="#c7d2fe" fontSize="12.5" fontWeight="800">גבורה</text>
                <text x="320" y="289" textAnchor="middle" fill="#cde5ff" fontSize="12" fontWeight="800">תפארת</text>
                <text x="100" y="248" textAnchor="middle" fill="#93c5fd" fontSize="12.5" fontWeight="800">מידות (חג״ת)</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              הולדת מוחין דגדלות — חב״ד מאירים את הראש ומצמיחים את מידות חג״ת
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 3 OT 2: TZELEM SHIELD ==================== */}
      {diagramId === 'p14-tzelem-shield' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Incoming Powerful Mochin Beam */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="295" y="18" width="50" height="82" rx="12" fill="url(#kavBeam)" opacity="0.85" filter="url(#softGlow)" />
            {showLabels && (
              <text x="445" y="54" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">אור מוחין עוצמתי</text>
            )}
          </g>

          {/* Outer & Inner Tzelem Protective Rings */}
          <g opacity={activeStep >= 1 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="202" r="108" fill="rgba(165,180,252,0.1)" stroke="#a5b4fc" strokeWidth="3" strokeDasharray="8 5" filter="url(#softGlow)" />
            <circle cx="320" cy="202" r="82" fill="rgba(244,197,83,0.12)" stroke="#fae09b" strokeWidth="2.8" />
            {showLabels && (
              <g>
                <text x="515" y="176" textAnchor="middle" fill="#c7d2fe" fontSize="12.5" fontWeight="800">צלם מקיף</text>
                <text x="125" y="176" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="800">צלם פנימי</text>
              </g>
            )}
          </g>

          {/* Protected ZA Core */}
          <g opacity={activeStep >= 0 ? 1 : 0.3} style={{ transition: 'opacity 0.5s ease' }}>
            <circle
              cx="320"
              cy="202"
              r="52"
              fill={activeStep >= 2 ? 'rgba(255,246,214,0.28)' : 'rgba(96,165,250,0.16)'}
              stroke={activeStep >= 2 ? '#fff6d6' : '#7cb8e8'}
              strokeWidth="2.6"
              filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            />
            {showLabels && (
              <g>
                <text x="320" y="198" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">כלי ז״א</text>
                <text x="320" y="218" textAnchor="middle" fill="#e2e8f0" fontSize="11">
                  {activeStep >= 2 ? 'מוגן ושלם!' : 'ממתין לצלם'}
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ה״צלם״ (לבוש נה״י דתבונה) מווסת את המוחין ומונע שבירת כלים
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 3 OT 3: CHASADIM GVUROT SPLIT ==================== */}
      {diagramId === 'p14-chasadim-gvurot-split' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Source: YISSUT */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="220" y="28" width="200" height="54" rx="14" fill="rgba(255,246,214,0.16)" stroke="#fff6d6" strokeWidth="2.2" />
            {showLabels && (
              <text x="320" y="60" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">מקור השפע — ישסו״ת</text>
            )}
          </g>

          {/* Split Streams */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            {/* Right Stream: Chasadim */}
            <path d="M 355 82 Q 465 130 465 186" fill="none" stroke="#fae09b" strokeWidth="4" filter="url(#softGlow)" />
            <rect x="378" y="148" width="174" height="72" rx="14" fill="rgba(250,224,155,0.16)" stroke="#fae09b" strokeWidth="2.2" />
            {/* Left Stream: Sweetened Gvurot */}
            <path d="M 285 82 Q 175 130 175 186" fill="none" stroke="#a5b4fc" strokeWidth="4" filter="url(#softGlow)" />
            <rect x="88" y="148" width="174" height="72" rx="14" fill="rgba(165,180,252,0.16)" stroke="#a5b4fc" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="465" y="178" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">חסדים (ימין)</text>
                <text x="465" y="200" textAnchor="middle" fill="#e2e8f0" fontSize="11">אהבה והתרחבות</text>
                <text x="175" y="178" textAnchor="middle" fill="#c7d2fe" fontSize="14" fontWeight="800">גבורות ממותקות</text>
                <text x="175" y="200" textAnchor="middle" fill="#e2e8f0" fontSize="11">גבול, מיקוד ודיוק</text>
              </g>
            )}
          </g>

          {/* Convergence in Middle Line (ZA) */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 465 220 Q 430 278 360 284" fill="none" stroke="#fae09b" strokeWidth="3.2" />
            <path d="M 175 220 Q 210 278 280 284" fill="none" stroke="#a5b4fc" strokeWidth="3.2" />
            <rect x="210" y="254" width="220" height="62" rx="16" fill="rgba(111,178,247,0.22)" stroke="#93c5fd" strokeWidth="2.5" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="320" y="282" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">מיזוג מאוזן בז״א</text>
                <text x="320" y="302" textAnchor="middle" fill="#cde5ff" fontSize="11">תפארת — קו אמצעי</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חסדים וגבורות ממותקות — שתי גדות האור הבונות רגש יציב ושלם
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 4 OT 1: DAAT CONNECTION ==================== */}
      {diagramId === 'p14-daat-connection' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top Circle: Mind (Chochma & Bina) */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="76" rx="150" ry="42" fill="rgba(255,246,214,0.14)" stroke="#fff6d6" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="72" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">השכל (חכמה ובינה)</text>
                <text x="320" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="11">הבנה בהירה בראש</text>
              </g>
            )}
          </g>

          {/* Bottom Circle: Heart (ChaGaT) */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="276" rx="150" ry="42" fill="rgba(111,178,247,0.14)" stroke="#7cb8e8" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="320" y="272" textAnchor="middle" fill="#cde5ff" fontSize="14.5" fontWeight="800">הלב והמידות (חג״ת)</text>
                <text x="320" y="292" textAnchor="middle" fill="#cbd5e1" fontSize="11">אהבה, יראה ורחמים בפועל</text>
              </g>
            )}
          </g>

          {/* Center Diamond: Daat */}
          <g opacity={activeStep >= 1 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <polygon points="320,132 375,176 320,220 265,176" fill="rgba(244,197,83,0.28)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
            {showLabels && (
              <text x="320" y="182" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">דעת</text>
            )}
          </g>

          {/* Continuous Beam */}
          <g opacity={activeStep >= 2 ? 1 : 0.12} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="118" x2="320" y2="132" stroke="url(#kavBeam)" strokeWidth="5" />
            <line x1="320" y1="220" x2="320" y2="234" stroke="url(#kavBeam)" strokeWidth="5" />
            {showLabels && (
              <g>
                <text x="500" y="180" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">חיבור והפנמה</text>
                <text x="140" y="180" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">מיזוג חסד וגבורה</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חיבור הדעת — הופך את הידע השכלי להרגשה חיה ומאירה בלב
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 4 OT 2: BIYA TIKKUN ROOT ==================== */}
      {diagramId === 'p14-biya-tikkun-root' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top: YISSUT in Atzilut */}
          <rect x="190" y="24" width="260" height="62" rx="16" fill="rgba(244,197,83,0.2)" stroke="#fae09b" strokeWidth="2.5" filter="url(#softGlow)" />
          {showLabels && (
            <g>
              <text x="320" y="52" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">ישסו״ת (באצילות)</text>
              <text x="320" y="72" textAnchor="middle" fill="#fae2a2" fontSize="11">שורש התיקון של בי״ע</text>
            </g>
          )}

          {/* Parsa Divider */}
          <line x1="80" y1="114" x2="560" y2="114" stroke="#94a3b8" strokeWidth="2" strokeDasharray="8 6" />
          {showLabels && (
            <text x="520" y="106" textAnchor="middle" fill="#94a3b8" fontSize="11">גבול הפרסא</text>
          )}

          {/* Three Worlds of BIYA */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            {[
              { name: 'עולם הבריאה', y: 136, c: '#a5b4fc' },
              { name: 'עולם היצירה', y: 196, c: '#7cb8e8' },
              { name: 'עולם העשייה', y: 256, c: '#64748b' },
            ].map((w) => (
              <g key={w.name}>
                <rect x="200" y={w.y} width="240" height="44" rx="12" fill="rgba(255,255,255,0.06)" stroke={w.c} strokeWidth="2" />
                {showLabels && (
                  <text x="320" y={w.y + 27} textAnchor="middle" fill={w.c} fontSize="13.5" fontWeight="800">{w.name}</text>
                )}
              </g>
            ))}
          </g>

          {/* Step 2: Ascending Sparks from BIYA to YISSUT */}
          <g opacity={activeStep >= 1 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 190 278 Q 115 180 185 58" fill="none" stroke="#93c5fd" strokeWidth="3" strokeDasharray="5 4" />
            <polygon points="188,52 175,60 189,67" fill="#93c5fd" />
            {showLabels && (
              <text x="105" y="182" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">עליית ניצוצות</text>
            )}
          </g>

          {/* Step 3: Descending Tikkun Light */}
          <g opacity={activeStep >= 2 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 455 58 Q 525 180 450 278" fill="none" stroke="#fae09b" strokeWidth="3.5" filter="url(#softGlow)" />
            <polygon points="446,284 460,276 447,269" fill="#fae09b" />
            {showLabels && (
              <text x="535" y="182" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">אור התיקון</text>
            )}
          </g>

          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              מעגל התיקון: ניצוצות עולים מבי״ע לישסו״ת ואור תיקון יורד ומאיר אותם
            </text>
          )}
        </g>
      )}

      {/* ==================== P14 CH 4 OT 3: GATEWAY PART 15 ==================== */}
      {diagramId === 'p14-gateway-part15' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Chain from Right to Left (RTL reading flow) */}
          <g opacity={activeStep >= 0 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="470" y="110" width="125" height="120" rx="16" fill="rgba(255,246,214,0.14)" stroke="#fff6d6" strokeWidth="2.2" />
            {showLabels && (
              <g>
                <text x="532" y="160" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">ישסו״ת</text>
                <text x="532" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="11">חלק י״ד</text>
                <text x="532" y="202" textAnchor="middle" fill="#fae2a2" fontSize="10.5">הגשר והמוחין</text>
              </g>
            )}
          </g>

          {/* Center: ZA Ready in Gadlut */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="468" y1="170" x2="404" y2="170" stroke="url(#kavBeam)" strokeWidth="4" />
            <polygon points="398,170 412,162 412,178" fill="#fae09b" />
            <rect x="255" y="96" width="140" height="148" rx="18" fill="rgba(244,197,83,0.18)" stroke="#fae09b" strokeWidth="2.6" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="325" y="146" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">זעיר אנפין</text>
                <text x="325" y="170" textAnchor="middle" fill="#fae2a2" fontSize="11.5">צלם + מוחין</text>
                <text x="325" y="192" textAnchor="middle" fill="#cde5ff" fontSize="11.5">+ חיבור הדעת</text>
                <text x="325" y="218" textAnchor="middle" fill="#a5b4fc" fontSize="11">קומת גדלות!</text>
              </g>
            )}
          </g>

          {/* Left: Golden Gateway to Part 15 (ZA & Nukva) */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="252" y1="170" x2="196" y2="170" stroke="#7cb8e8" strokeWidth="4" />
            <polygon points="190,170 204,162 204,178" fill="#7cb8e8" />
            <path d="M 48 244 L 48 148 Q 118 68 188 148 L 188 244 Z" fill="rgba(124,184,232,0.16)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
            {showLabels && (
              <g>
                <text x="118" y="160" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">חלק ט״ו</text>
                <text x="118" y="184" textAnchor="middle" fill="#cde5ff" fontSize="12.5" fontWeight="700">ז״א ונוקבא</text>
                <text x="118" y="208" textAnchor="middle" fill="#fae2a2" fontSize="11">השער נפתח</text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עם השלמת עבודת ישסו״ת — זעיר אנפין מוכן לקומתו השלמה ולנוקבא (חלק ט״ו)
            </text>
          )}
        </g>
      )}
    </>
  );
};
