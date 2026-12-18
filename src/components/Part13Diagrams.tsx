import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part13DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part13Diagrams: React.FC<Part13DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P13 CH 1 OT 1: AA TO ABBA & IMA ==================== */}
      {diagramId === 'p13-aa-to-abba-ima' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Rosh de-Arich Anpin (Top Center) */}
          <circle cx="320" cy="86" r="52" fill="rgba(255, 246, 214, 0.14)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          <circle cx="320" cy="86" r="24" fill="rgba(250, 224, 155, 0.25)" stroke="#fae09b" strokeWidth="1.6" strokeDasharray="4 4" />

          {/* Step 2: Abba (Right) & Ima (Left) emerging */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 366 108 Q 455 135 468 188" fill="none" stroke="url(#kavBeam)" strokeWidth="3.2" />
            <path d="M 274 108 Q 185 135 172 188" fill="none" stroke="#7cb8e8" strokeWidth="3.2" />

            <rect x="388" y="190" width="160" height="106" rx="18" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2.4" />
            <rect x="92" y="190" width="160" height="106" rx="18" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.4" />
          </g>

          {/* Step 3: Balanced illumination bridge */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="254" y1="243" x2="386" y2="243" stroke="#fff6d6" strokeWidth="2.4" strokeDasharray="6 5" />
            <circle cx="320" cy="243" r="14" fill="#fae09b" opacity="0.85" filter="url(#softGlow)" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="82" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">ראש אריך אנפין</text>
              <text x="320" y="100" textAnchor="middle" fill="#fde68a" fontSize="10.5">מוחא סתימאה (כתר)</text>

              <text x="468" y="226" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">אבא עילאה</text>
              <text x="468" y="248" textAnchor="middle" fill="#e2e8f0" fontSize="11">חכמה — קו ימין</text>
              <text x="468" y="270" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">מקור הניצוץ וההשראה</text>

              <text x="172" y="226" textAnchor="middle" fill="#7cb8e8" fontSize="14" fontWeight="800">אמא עילאה</text>
              <text x="172" y="248" textAnchor="middle" fill="#e2e8f0" fontSize="11">בינה — קו שמאל</text>
              <text x="172" y="270" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">מעיין ההבנה והחסדים</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                אבא ואמא נאצלים מראש אריך אנפין ומתרגמים את הכתר לשפע גלוי ומאוזן
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 1 OT 2: ABBA CHOCHMA ==================== */}
      {diagramId === 'p13-abba-chochma' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top Keter spark source */}
          <rect x="240" y="26" width="160" height="44" rx="12" fill="rgba(255,255,255,0.08)" stroke="#fff6d6" strokeWidth="1.8" />
          <line x1="320" y1="70" x2="320" y2="122" stroke="url(#kavBeam)" strokeWidth="3.5" />

          {/* Step 2: Concentrated Chochma Point */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="320" cy="176" r="54" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2.4" />
            <circle cx="320" cy="176" r="22" fill="#fae09b" opacity="0.88" filter="url(#softGlow)" />
          </g>

          {/* Step 3: Generous flow toward Ima (Chafetz Chesed) */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 264 176 Q 190 176 155 245" fill="none" stroke="url(#kavBeam)" strokeWidth="3.6" />
            <circle cx="145" cy="264" r="34" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.2" />
            <path d="M 376 176 Q 450 176 485 245" fill="none" stroke="#fae09b" strokeWidth="2" strokeDasharray="5 5" opacity="0.65" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="53" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="700">מוחא סתימאה (א״א)</text>
              <text x="320" y="172" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="800">ניצוץ</text>
              <text x="320" y="187" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="800">חכמה</text>
              <text x="455" y="168" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">אבא עילאה</text>
              <text x="455" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">כוח ההשראה הטהור</text>

              <text x="145" y="261" textAnchor="middle" fill="#7cb8e8" fontSize="12" fontWeight="800">אל אמא</text>
              <text x="145" y="277" textAnchor="middle" fill="#cbd5e1" fontSize="10">בחפץ חסד</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                אבא עילאה מרכז את ניצוץ החכמה ומעניק אותו בנדיבות שלמה אל אמא
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 1 OT 3: IMA BINA ==================== */}
      {diagramId === 'p13-ima-bina' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Incoming spark from Abba */}
          <circle cx="515" cy="175" r="24" fill="rgba(250, 224, 155, 0.25)" stroke="#fae09b" strokeWidth="2.2" filter="url(#softGlow)" />
          <line x1="490" y1="175" x2="388" y2="175" stroke="url(#kavBeam)" strokeWidth="3" />

          {/* Step 2: Expansion in Bina Palace */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="290" cy="175" r="92" fill="rgba(124, 184, 232, 0.12)" stroke="#7cb8e8" strokeWidth="2.4" />
            <circle cx="290" cy="175" r="56" fill="rgba(165, 180, 252, 0.14)" stroke="#a5b4fc" strokeWidth="1.8" strokeDasharray="5 4" />
            <circle cx="290" cy="175" r="20" fill="#fae09b" opacity="0.85" />
          </g>

          {/* Step 3: Chasadim waves expanding outward */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <circle cx="290" cy="175" r="126" fill="none" stroke="#7cb8e8" strokeWidth="1.8" strokeDasharray="8 6" opacity="0.7" />
            <path d="M 290 268 L 290 306" stroke="#7cb8e8" strokeWidth="3" />
            <path d="M 225 256 L 195 302" stroke="#7cb8e8" strokeWidth="2.2" opacity="0.8" />
            <path d="M 355 256 L 385 302" stroke="#7cb8e8" strokeWidth="2.2" opacity="0.8" />
          </g>

          {showLabels && (
            <g>
              <text x="515" y="179" textAnchor="middle" fill="#fff6d6" fontSize="11.5" fontWeight="800">ניצוץ</text>
              <text x="515" y="218" textAnchor="middle" fill="#fae09b" fontSize="11.5" fontWeight="700">מאבא</text>

              <text x="290" y="106" textAnchor="middle" fill="#7cb8e8" fontSize="13.5" fontWeight="800">היכל הבינה — אמא עילאה</text>
              <text x="290" y="215" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">פיתוח והרחבה בחסדים</text>

              <text x="112" y="166" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="700">מעיין חסדים</text>
              <text x="112" y="184" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">(אווירא)</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                אמא קולטת את ניצוץ החכמה, מרחיבה אותו להבנה ועוטפת אותו במעיין חסדים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 2 OT 1: TREIN REIN ==================== */}
      {diagramId === 'p13-trein-rein' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Abba (Right) & Ima (Left) Panim be-Panim */}
          <rect x="385" y="96" width="155" height="156" rx="22" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2.6" />
          <rect x="100" y="96" width="155" height="156" rx="22" fill="rgba(124, 184, 232, 0.14)" stroke="#7cb8e8" strokeWidth="2.6" />

          {/* Step 2: Continuous infinity flow between them */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 255 150 Q 320 120 385 150" fill="none" stroke="#7cb8e8" strokeWidth="3.4" />
            <path d="M 385 198 Q 320 228 255 198" fill="none" stroke="url(#kavBeam)" strokeWidth="3.4" />
            <circle cx="320" cy="174" r="18" fill="rgba(255, 246, 214, 0.28)" stroke="#fff6d6" strokeWidth="2" filter="url(#softGlow)" />
          </g>

          {/* Step 3: Eternal unifying aura */}
          <g opacity={activeStep >= 2 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="174" rx="260" ry="118" fill="none" stroke="#fae09b" strokeWidth="2" strokeDasharray="8 6" opacity="0.75" />
          </g>

          {showLabels && (
            <g>
              <text x="462" y="156" textAnchor="middle" fill="#fae09b" fontSize="15" fontWeight="800">אבא עילאה</text>
              <text x="462" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">פנים אל אמא</text>
              <text x="462" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">השפעה תמידית</text>

              <text x="178" y="156" textAnchor="middle" fill="#7cb8e8" fontSize="15" fontWeight="800">אמא עילאה</text>
              <text x="178" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">פנים אל אבא</text>
              <text x="178" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">אהבה וחסד תמידי</text>

              <text x="320" y="178" textAnchor="middle" fill="#fff6d6" fontSize="11" fontWeight="800">איחוד</text>
              <text x="320" y="76" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">תרין רעין דלא מתפרשין</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                זיווג דלא פסיק — שני רעים נאמנים העומדים תמיד פנים בפנים ללא הפסקה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 2 OT 2: HASHVAAT TZURA OV ==================== */}
      {diagramId === 'p13-hashvaat-tzura-ov' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Two matching frequency waves */}
          <path
            d="M 80 120 Q 140 75 200 120 T 320 120 T 440 120 T 560 120"
            fill="none"
            stroke="#fae09b"
            strokeWidth="3.2"
          />
          <path
            d="M 80 225 Q 140 180 200 225 T 320 225 T 440 225 T 560 225"
            fill="none"
            stroke="#7cb8e8"
            strokeWidth="3.2"
          />

          {/* Step 2: Convergence into one unified golden-blue wave */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path
              d="M 110 172 Q 162 135 215 172 T 320 172 T 425 172 T 530 172"
              fill="none"
              stroke="#fff6d6"
              strokeWidth="4.2"
              filter="url(#softGlow)"
            />
          </g>

          {/* Step 3: Shield of Chafetz Chesed */}
          <g opacity={activeStep >= 2 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="64" y="62" width="512" height="222" rx="28" fill="rgba(250, 224, 155, 0.06)" stroke="#fae09b" strokeWidth="2.2" strokeDasharray="7 5" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="88" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">תדר אבא: חפץ חסד והשפעה נקייה</text>
              <text x="320" y="176" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">השוואת צורה מושלמת = דבקות נצחית</text>
              <text x="320" y="264" textAnchor="middle" fill="#7cb8e8" fontSize="12.5" fontWeight="700">תדר אמא: חפץ חסד והשפעה נקייה</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                כשאין שינוי צורה ואגו — שום כוח אינו יכול לנתק את הזיווג התמידי
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 2 OT 3: WORLDS STABILITY ==================== */}
      {diagramId === 'p13-worlds-stability' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top steady anchor: Ov Ilain */}
          <rect x="165" y="28" width="310" height="68" rx="18" fill="rgba(255, 246, 214, 0.18)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />

          {/* Step 2: Central life pillar descending */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="306" y="96" width="28" height="206" fill="url(#kavBeam)" opacity="0.55" />
            {[
              { name: 'עולם האצילות', y: 122, w: 380, c: '#fae09b' },
              { name: 'עולם הבריאה', y: 174, w: 340, c: '#93c5fd' },
              { name: 'עולם היצירה', y: 226, w: 300, c: '#a5b4fc' },
              { name: 'עולם העשייה', y: 274, w: 260, c: '#94a3b8' },
            ].map((w) => (
              <g key={w.name}>
                <rect x={320 - w.w / 2} y={w.y} width={w.w} height="34" rx="10" fill="rgba(255,255,255,0.06)" stroke={w.c} strokeWidth="1.8" />
                {showLabels && (
                  <text x="320" y={w.y + 22} textAnchor="middle" fill={w.c} fontSize="12" fontWeight="700">{w.name}</text>
                )}
              </g>
            ))}
          </g>

          {/* Step 3: Protective canopy */}
          <g opacity={activeStep >= 2 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 105 314 Q 320 4 535 314" fill="none" stroke="#7cb8e8" strokeWidth="2.2" strokeDasharray="6 6" opacity="0.7" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="56" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">או״א עילאין — זיווג דלא פסיק</text>
              <text x="320" y="78" textAnchor="middle" fill="#fde68a" fontSize="11">העוגן הקבוע מעל כל העולמות</text>
              <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                רשת הביטחון של הבריאה: הזיווג התמידי מחזיק ומגן על כל עולמות אבי״ע
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 3 OT 1: OR HACHASADIM ==================== */}
      {diagramId === 'p13-or-hachasadim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Source: Chafetz Chesed */}
          <circle cx="320" cy="86" r="44" fill="rgba(124, 184, 232, 0.22)" stroke="#7cb8e8" strokeWidth="2.6" filter="url(#softGlow)" />

          {/* Step 2: Expanding Avira rings */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <ellipse cx="320" cy="186" rx="190" ry="74" fill="rgba(124, 184, 232, 0.1)" stroke="#93c5fd" strokeWidth="2" />
            <ellipse cx="320" cy="186" rx="250" ry="102" fill="none" stroke="#7cb8e8" strokeWidth="1.6" strokeDasharray="7 5" opacity="0.75" />
          </g>

          {/* Step 3: Open calm vessels breathing */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            {[170, 320, 470].map((cx) => (
              <rect key={cx} x={cx - 52} y="246" width="104" height="52" rx="14" fill="rgba(147, 197, 253, 0.16)" stroke="#93c5fd" strokeWidth="2" />
            ))}
          </g>

          {showLabels && (
            <g>
              <text x="320" y="83" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="800">חפץ חסד</text>
              <text x="320" y="101" textAnchor="middle" fill="#93c5fd" fontSize="10.5">אמא עילאה</text>

              <text x="320" y="182" textAnchor="middle" fill="#bae6fd" fontSize="15" fontWeight="800">אור החסדים — אווירא</text>
              <text x="320" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">מרחב נשימה, חירות ושלווה</text>

              <text x="170" y="276" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">כלי פתוח</text>
              <text x="320" y="276" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">כלי בטוח</text>
              <text x="470" y="276" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">כלי נושם</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                אור החסדים ("אווירא") מכשיר את הכלים לנשום בביטחון לפני קבלת החכמה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 3 OT 2: OR HACHOCHMA ==================== */}
      {diagramId === 'p13-or-hachochma' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Intense Chochma beam from top */}
          <circle cx="320" cy="64" r="36" fill="#fae09b" opacity="0.9" filter="url(#softGlow)" />
          <polygon points="295,96 345,96 385,186 255,186" fill="url(#kavBeam)" opacity="0.45" />

          {/* Step 2: Barrier / Limit for uncovered light */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="120" y1="192" x2="520" y2="192" stroke="#fca5a5" strokeWidth="2.8" strokeDasharray="8 6" />
            <rect x="210" y="232" width="220" height="58" rx="14" fill="rgba(255,255,255,0.06)" stroke="#94a3b8" strokeWidth="2" />
          </g>

          {/* Step 3: Side invitation to Ima's Chasadim */}
          <g opacity={activeStep >= 2 ? 1 : 0.14} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 385 152 Q 485 162 495 232" fill="none" stroke="#7cb8e8" strokeWidth="3" strokeDasharray="6 4" />
            <circle cx="495" cy="258" r="34" fill="rgba(124, 184, 232, 0.18)" stroke="#7cb8e8" strokeWidth="2.2" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="68" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">אור החכמה</text>
              <text x="320" y="148" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">עוצמת ראייה והשראה</text>
              <text x="320" y="212" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="700">אור חשוף — עז מדי לכלים תחתונים ללא חסדים</text>
              <text x="320" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="700">כלים תחתונים (זקוקים ללבוש)</text>

              <text x="495" y="254" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="800">לבוש</text>
              <text x="495" y="270" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="800">חסדים</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                אור החכמה הוא אור החיים, אך אינו יכול להאיר לתחתונים בלי מעטפת של חסדים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 3 OT 3: HALBASHAT CHOCHMA ==================== */}
      {diagramId === 'p13-halbashat-chochma' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Step 1: Separate sources at top */}
          <circle cx="445" cy="76" r="34" fill="rgba(250, 224, 155, 0.24)" stroke="#fae09b" strokeWidth="2.4" />
          <circle cx="195" cy="76" r="34" fill="rgba(124, 184, 232, 0.24)" stroke="#7cb8e8" strokeWidth="2.4" />

          {/* Step 2: Enclothing Chochma inside Chasadim */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 422 104 L 352 154" stroke="#fae09b" strokeWidth="2.6" />
            <path d="M 218 104 L 288 154" stroke="#7cb8e8" strokeWidth="2.6" />
            <circle cx="320" cy="186" r="64" fill="rgba(124, 184, 232, 0.22)" stroke="#7cb8e8" strokeWidth="3" filter="url(#softGlow)" />
            <circle cx="320" cy="186" r="32" fill="#fae09b" opacity="0.92" />
          </g>

          {/* Step 3: Gentle illumination to lower vessels */}
          <g opacity={activeStep >= 2 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="250" x2="320" y2="282" stroke="#fff6d6" strokeWidth="3.2" />
            <rect x="170" y="284" width="300" height="38" rx="12" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2" />
          </g>

          {showLabels && (
            <g>
              <text x="445" y="80" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="800">אור חכמה</text>
              <text x="195" y="80" textAnchor="middle" fill="#7cb8e8" fontSize="12" fontWeight="800">אור חסדים</text>

              <text x="320" y="190" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="800">חכמה</text>
              <text x="320" y="236" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="700">מעטפת חסדים (אמא)</text>

              <text x="320" y="308" textAnchor="middle" fill="#fff6d6" fontSize="12.5" fontWeight="700">אור בר-הכלה המאיר ובונה את התחתונים</text>

              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                אמא מלבישה את החכמה בחסדים — הופכת את האמת לנגישה, רכה ומחייה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 4 OT 1: OV AND YISSUT ==================== */}
      {diagramId === 'p13-ov-and-yissut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Upper Floor: Ov Ilain */}
          <rect x="145" y="34" width="350" height="82" rx="18" fill="rgba(255, 246, 214, 0.16)" stroke="#fae09b" strokeWidth="2.6" filter="url(#softGlow)" />

          {/* Step 2: Lower Floor: YISSUT */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="320" y1="116" x2="320" y2="146" stroke="url(#kavBeam)" strokeWidth="3.2" />
            <rect x="175" y="148" width="290" height="82" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
          </g>

          {/* Step 3: Banim (ZA & Nukva) receiving */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="255" y1="230" x2="225" y2="262" stroke="#7cb8e8" strokeWidth="2.4" />
            <line x1="385" y1="230" x2="415" y2="262" stroke="#fae09b" strokeWidth="2.4" />
            <rect x="345" y="264" width="150" height="48" rx="14" fill="rgba(165, 180, 252, 0.14)" stroke="#a5b4fc" strokeWidth="2" />
            <rect x="145" y="264" width="150" height="48" rx="14" fill="rgba(165, 180, 252, 0.14)" stroke="#a5b4fc" strokeWidth="2" />
          </g>

          {showLabels && (
            <g>
              <text x="320" y="66" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">או״א עילאין (הראש העליון)</text>
              <text x="320" y="92" textAnchor="middle" fill="#fde68a" fontSize="11.5">קביעות נצחית — חפץ חסד וזיווג דלא פסיק</text>

              <text x="320" y="180" textAnchor="middle" fill="#93c5fd" fontSize="14.5" fontWeight="800">ישסו״ת (ישראל סבא ותבונה)</text>
              <text x="320" y="206" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">החלק התחתון המוליד והמנגיש מוחין</text>

              <text x="420" y="293" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontWeight="800">זעיר אנפין</text>
              <text x="220" y="293" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontWeight="800">נוקבא</text>

              <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                חלוקה גאונית: יציבות נצחית באו״א עילאין לצד הולדה והנגשה פעילה בישסו״ת
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 4 OT 2: EDUCATING BANIM ==================== */}
      {diagramId === 'p13-educating-banim' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Top canopy: YISSUT guidance */}
          <path d="M 100 66 Q 320 20 540 66" fill="none" stroke="#fae09b" strokeWidth="3" filter="url(#softGlow)" />

          {/* Three ascending growth steps (RTL: right to left) */}
          {[
            { title: 'שלב הקטנות', sub: 'אור חסדים וביטחון', x: 475, h: 100, c: '#7cb8e8', min: 0 },
            { title: 'התבגרות הכלים', sub: 'למידת ההשפעה', x: 320, h: 150, c: '#a5b4fc', min: 1 },
            { title: 'שלב הגדלות', sub: 'חכמה בתוך חסדים', x: 165, h: 202, c: '#fae09b', min: 2 },
          ].map((s) => {
            const y = 306 - s.h;
            return (
              <g key={s.title} opacity={activeStep >= s.min ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
                <rect x={s.x - 66} y={y} width="132" height={s.h} rx="16" fill="rgba(255,255,255,0.07)" stroke={s.c} strokeWidth="2.4" />
                {showLabels && (
                  <g>
                    <text x={s.x} y={y + 30} textAnchor="middle" fill={s.c} fontSize="13.5" fontWeight="800">{s.title}</text>
                    <text x={s.x} y={y + 52} textAnchor="middle" fill="#e2e8f0" fontSize="11">{s.sub}</text>
                  </g>
                )}
              </g>
            );
          })}

          {showLabels && (
            <g>
              <text x="320" y="42" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">הנהגה וחינוך מאו״א וישסו״ת</text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                חינוך ה״בנים״ (ז״א ונוקבא) במידה והדרגה — מקטנות וחסדים ועד גדלות מאירה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P13 CH 4 OT 3: GATEWAY PART 14 ==================== */}
      {diagramId === 'p13-gateway-part14' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right Pillar: Part 13 Summary */}
          <rect x="408" y="96" width="166" height="170" rx="18" fill="rgba(250, 224, 155, 0.14)" stroke="#fae09b" strokeWidth="2.4" />

          {/* Step 2: Golden-Blue Archway in center */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            <path d="M 262 266 L 262 154 A 58 58 0 0 1 378 154 L 378 266" fill="rgba(124, 184, 232, 0.14)" stroke="#fff6d6" strokeWidth="3" filter="url(#softGlow)" />
            <circle cx="320" cy="176" r="18" fill="#fae09b" opacity="0.88" />
          </g>

          {/* Step 3: Left Horizon: Part 14 YISSUT */}
          <g opacity={activeStep >= 2 ? 1 : 0.16} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="66" y="96" width="166" height="170" rx="18" fill="rgba(124, 184, 232, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
            <line x1="262" y1="180" x2="234" y2="180" stroke="#7cb8e8" strokeWidth="3" />
            <line x1="406" y1="180" x2="378" y2="180" stroke="#fae09b" strokeWidth="3" />
          </g>

          {showLabels && (
            <g>
              <text x="491" y="144" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">חלק י״ג</text>
              <text x="491" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">או״א עילאין</text>
              <text x="491" y="192" textAnchor="middle" fill="#cbd5e1" fontSize="11">זיווג דלא פסיק</text>
              <text x="491" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="11">חכמה בחסדים</text>

              <text x="320" y="138" textAnchor="middle" fill="#fff6d6" fontSize="12" fontWeight="800">שער</text>
              <text x="320" y="232" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">לחלק י״ד</text>

              <text x="149" y="144" textAnchor="middle" fill="#7cb8e8" fontSize="14" fontWeight="800">חלק י״ד</text>
              <text x="149" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">ישראל סבא ותבונה</text>
              <text x="149" y="192" textAnchor="middle" fill="#cbd5e1" fontSize="11">הולדת המוחין</text>
              <text x="149" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="11">בניין זעיר אנפין</text>

              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">
                מן היסוד הנצחי של אבא ואמא עילאין נפתח השער אל חלק י״ד — ישראל סבא ותבונה
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
