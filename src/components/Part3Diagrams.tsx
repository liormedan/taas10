import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part3DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part3Diagrams: React.FC<Part3DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P3 CH 1 OT 1: PNIMI & MAKIF ESSENCE ==================== */}
      {diagramId === 'p3-pnimi-makif-essence' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {activeStep >= 1 && (
            <g className="svg-fade-in">
              {[156, 134, 114].map((r, i) => (
                <circle
                  key={r}
                  cx="320"
                  cy="186"
                  r={r}
                  fill="none"
                  stroke="#fae09b"
                  strokeWidth={2.4 - i * 0.4}
                  strokeOpacity={0.7 - i * 0.12}
                  strokeDasharray={i === 1 ? '8 6' : undefined}
                  className="svg-pulse-slow"
                />
              ))}
            </g>
          )}
          <circle cx="320" cy="186" r="78" fill="rgba(244, 197, 83, 0.28)" stroke="#ffffff" strokeWidth="2.8" filter="url(#softGlow)" />
          <circle cx="320" cy="186" r="52" fill="url(#einSofGlow)" opacity="0.86" />
          {showLabels && (
            <g>
              <text x="320" y="182" textAnchor="middle" fill="#3a2104" fontSize="15" fontWeight="800">אור פנימי</text>
              <text x="320" y="202" textAnchor="middle" fill="#5c3608" fontSize="11.5" fontWeight="700">בתוך הכלי</text>
              {activeStep >= 1 && (
                <g>
                  <rect x="442" y="26" width="174" height="30" rx="15" fill="rgba(244, 197, 83, 0.16)" stroke="rgba(244, 197, 83, 0.5)" />
                  <text x="529" y="45" textAnchor="middle" fill="#fae2a2" fontSize="12.5" fontWeight="700">אור מקיף (סובב מבחוץ)</text>
                </g>
              )}
              <text x="320" y="356" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                כל כלי חי מאור פנימי (יציבות והווה) ומאור מקיף (השראה ועתיד)
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 1 OT 2: MASACH GATE ==================== */}
      {diagramId === 'p3-masach-gate' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Vast incoming light */}
          <polygon points="210,16 430,16 390,124 250,124" fill="url(#einSofGlow)" opacity="0.72" filter="url(#softGlow)" />
          {/* Masach Gate */}
          <rect x="200" y="124" width="240" height="18" rx="9" fill="#fae09b" filter="url(#softGlow)" />
          {/* Measured inner stream */}
          {activeStep >= 1 && (
            <rect x="302" y="142" width="36" height="156" rx="14" fill="url(#kavBeam)" opacity="0.9" className="svg-fade-in" />
          )}
          {/* Vessel */}
          <rect x="235" y="144" width="170" height="162" rx="22" fill="rgba(111, 178, 247, 0.12)" stroke="#7cb8e8" strokeWidth="2.4" />
          {/* Outer halo for remaining Makif */}
          {activeStep >= 2 && (
            <g className="svg-fade-in" stroke="#fae09b" strokeWidth="2" fill="none" strokeDasharray="6 5">
              <path d="M 215 138 Q 140 225 225 316" />
              <path d="M 425 138 Q 500 225 415 316" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="320" y="64" textAnchor="middle" fill="#3a2104" fontSize="14" fontWeight="800">שפע עליון מלא</text>
              <text x="320" y="137" textAnchor="middle" fill="#161004" fontSize="11.5" fontWeight="800">שער המסך</text>
              <text x="320" y="232" textAnchor="middle" fill="#161004" fontSize="12" fontWeight="800">פנימי</text>
              {activeStep >= 2 && (
                <text x="525" y="232" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">אור מקיף</text>
              )}
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                המסך מכניס פנימה רק מה שמולבש בכוונת השפעה, והשאר נשאר כמקיף
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 1 OT 3: MAKIF ASPIRATION ==================== */}
      {diagramId === 'p3-makif-aspiration' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Distant cosmic aurora arcs */}
          <path d="M 100 130 Q 320 15 540 130" fill="none" stroke="#fae09b" strokeWidth="5" opacity={activeStep >= 1 ? 0.85 : 0.3} filter="url(#softGlow)" />
          <path d="M 140 165 Q 320 65 500 165" fill="none" stroke="#cde5ff" strokeWidth="3" opacity={activeStep >= 1 ? 0.72 : 0.25} />
          {/* Vessel growing in step 3 */}
          <circle
            cx="320"
            cy="245"
            r={activeStep >= 2 ? 70 : 52}
            fill="rgba(244, 197, 83, 0.22)"
            stroke="#fae09b"
            strokeWidth="2.6"
            filter="url(#softGlow)"
            style={{ transition: 'r 0.7s ease' }}
          />
          {showLabels && (
            <g>
              <text x="320" y="66" textAnchor="middle" fill="#fff6d6" fontSize="14.5" fontWeight="800">אור מקיף — מאיר מרחוק ומזכך</text>
              <text x="320" y="250" textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">
                {activeStep >= 2 ? 'כלי מתרחב ומתזכך' : 'הכלי הנוכחי'}
              </text>
              <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                השאיפה אל האור המקיף מרחיבה ומזככת את הכלי מבפנים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 1 OT 4: TWO ILLUMINATIONS ==================== */}
      {diagramId === 'p3-two-illuminations' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right box: Inner Light */}
          <rect x="350" y="74" width="235" height="215" rx="20" fill="rgba(111, 178, 247, 0.14)" stroke="#7cb8e8" strokeWidth="2.2" />
          {/* Left box: Surrounding Light */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="55" y="74" width="235" height="215" rx="20" fill="rgba(244, 197, 83, 0.14)" stroke="#fae09b" strokeWidth="2.2" strokeDasharray="8 5" />
          </g>
          {showLabels && (
            <g>
              <text x="467" y="114" textAnchor="middle" fill="#cde5ff" fontSize="15" fontWeight="800">אור פנימי</text>
              <text x="467" y="152" textAnchor="middle" fill="#e6eefc" fontSize="12.5">• מדוד ומוגבל בגבול המסך</text>
              <text x="467" y="184" textAnchor="middle" fill="#e6eefc" fontSize="12.5">• מושג בבהירות ובפירוט</text>
              <text x="467" y="216" textAnchor="middle" fill="#e6eefc" fontSize="12.5">• מעניק יציבות והווה</text>

              <text x="172" y="114" textAnchor="middle" fill="#fae09b" fontSize="15" fontWeight="800">אור מקיף</text>
              <text x="172" y="152" textAnchor="middle" fill="#e6eefc" fontSize="12.5">• עצום ורחב לאין שיעור</text>
              <text x="172" y="184" textAnchor="middle" fill="#e6eefc" fontSize="12.5">• מורגש ככלל וכגעגוע</text>
              <text x="172" y="216" textAnchor="middle" fill="#e6eefc" fontSize="12.5">• מנוע ההשראה והצמיחה</text>

              <text x="320" y="344" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                יחד הם משלימים: בהירות מדויקת מבפנים + אופק אינסופי מבחוץ
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 2 OT 1: ZACHUT & AVIUT ==================== */}
      {diagramId === 'p3-zachut-aviut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'כתר (זך ביותר)', w: 150, y: 44, c: '#fff6d6' },
            { name: 'חכמה (בחינה א׳)', w: 220, y: 100, c: '#fae09b' },
            { name: 'בינה (בחינה ב׳)', w: 290, y: 156, c: '#9ed0f7' },
            { name: 'ז״א (בחינה ג׳)', w: 360, y: 212, c: '#818cf8' },
            { name: 'מלכות (עביות שלמה)', w: 430, y: 268, c: '#f4c553' },
          ].map((row, idx) => (
            <g key={row.name} opacity={activeStep === 0 && idx > 2 ? 0.3 : 1} style={{ transition: 'opacity 0.5s ease' }}>
              <rect x={320 - row.w / 2} y={row.y} width={row.w} height="42" rx="12" fill="rgba(255,255,255,0.06)" stroke={row.c} strokeWidth="2.2" />
              {showLabels && (
                <text x="320" y={row.y + 26} textAnchor="middle" fill="#f3f6fc" fontSize="13" fontWeight="700">{row.name}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              עביות (רצון גדול) + מסך טהור = קומת אור אדירה!
            </text>
          )}
        </g>
      )}

      {/* ==================== P3 CH 2 OT 2: KABALA & HASHPAA ==================== */}
      {diagramId === 'p3-kabala-hashpaa' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="170" y="42" width="300" height="96" rx="20" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2.4" />
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="170" y="196" width="300" height="106" rx="20" fill="rgba(111, 178, 247, 0.16)" stroke="#7cb8e8" strokeWidth="2.4" />
          </g>
          {activeStep >= 2 && (
            <g stroke="#fae09b" strokeWidth="3" className="svg-fade-in">
              <line x1="270" y1="140" x2="270" y2="194" />
              <line x1="370" y1="194" x2="370" y2="140" stroke="#7cb8e8" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="320" y="84" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">כלי השפעה (גע״י — כתר וחכמה)</text>
              <text x="320" y="110" textAnchor="middle" fill="#fae09b" fontSize="12">מקרינים ומעבירים שפע הלאה</text>
              <text x="320" y="242" textAnchor="middle" fill="#e6f2ff" fontSize="15" fontWeight="800">כלי קבלה (אח״פ — בינה, ז״א ומלכות)</text>
              <text x="320" y="268" textAnchor="middle" fill="#cde5ff" fontSize="12">קולטים ומממשים את השפע בפועל</text>
              <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                משדר ומקלט: שתי מערכות הכלים משלימות יחד מעגל חיים שלם
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 2 OT 3: HASHVAAT FIT ==================== */}
      {diagramId === 'p3-hashvaat-fit' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[90, 145, 200, 255].map((y, idx) => (
            <path
              key={y}
              d={`M 60 ${y} Q 190 ${y - 22} 320 ${y} T 580 ${y}`}
              fill="none"
              stroke={idx === 1 && activeStep >= 2 ? '#fae09b' : '#475569'}
              strokeWidth={idx === 1 && activeStep >= 2 ? 4 : 1.8}
              opacity={idx === 1 && activeStep >= 2 ? 1 : 0.45}
              filter={idx === 1 && activeStep >= 2 ? 'url(#softGlow)' : undefined}
            />
          ))}
          <circle cx="320" cy="145" r="46" fill="rgba(244, 197, 83, 0.24)" stroke="#fff6d6" strokeWidth="2.8" />
          {showLabels && (
            <g>
              <text x="320" y="142" textAnchor="middle" fill="#fff8de" fontSize="13" fontWeight="800">הכלי</text>
              <text x="320" y="160" textAnchor="middle" fill="#fae09b" fontSize="10.5">תדר ההשתוות</text>
              <text x="320" y="338" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                חוק התדר: הכלי קולט כאור פנימי את התדר שאליו הוא מכוון בהשוואת צורה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 2 OT 4: VESSEL LIMIT ==================== */}
      {diagramId === 'p3-vessel-limit' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="200" y="54" width="240" height="146" rx="18" fill="rgba(244, 197, 83, 0.24)" stroke="#fae09b" strokeWidth="2.5" />
          <line x1="120" y1="204" x2="520" y2="204" stroke="#ff9e8a" strokeWidth="3.5" strokeDasharray="10 6" />
          <rect x="200" y="210" width="240" height="92" rx="18" fill="rgba(148, 163, 184, 0.08)" stroke="#64748b" strokeWidth="1.8" strokeDasharray="6 4" />
          {showLabels && (
            <g>
              <text x="320" y="128" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">אור פנימי (עד קו הגבול)</text>
              <rect x="225" y="189" width="190" height="28" rx="14" fill="#0b1124" stroke="#ff9e8a" strokeWidth="1.5" />
              <text x="320" y="208" textAnchor="middle" fill="#ffc4b8" fontSize="12" fontWeight="800">גבול המסך (קו הטבור)</text>
              <text x="320" y="262" textAnchor="middle" fill="#94a3b8" fontSize="13">אזור העצירה — מחכה לביטוש</text>
              <text x="320" y="350" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בנקודת הגבול נפגשים האור הפנימי והמקיף — מכאן מתחיל הביטוש!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 3 OT 1: BITUSH MEETING ==================== */}
      {diagramId === 'p3-bitush-meeting' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="320" cy="186" r="134" fill="none" stroke="#fae09b" strokeWidth="3" strokeDasharray="8 5" className="svg-pulse-slow" />
          <circle cx="320" cy="186" r="88" fill="rgba(111, 178, 247, 0.18)" stroke="#ffffff" strokeWidth={activeStep >= 2 ? 4 : 2.5} filter="url(#softGlow)" />
          {activeStep >= 1 && (
            <g stroke="#fae09b" strokeWidth="2.8" className="svg-fade-in">
              <line x1="165" y1="186" x2="225" y2="186" />
              <line x1="475" y1="186" x2="415" y2="186" />
              <line x1="320" y1="36" x2="320" y2="92" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="320" y="182" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">אור פנימי</text>
              <text x="320" y="204" textAnchor="middle" fill="#cde5ff" fontSize="11.5">מוגן בתוך המסך</text>
              <text x="530" y="186" textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="700">אור מקיף</text>
              <text x="320" y="354" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                ביטוש או״פ ואו״מ: חיכוך בונה המלטש את המסך כמו יהלום
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 3 OT 2: GUEST & HOST ==================== */}
      {diagramId === 'p3-guest-host' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <circle cx="465" cy="175" r="64" fill="rgba(244, 197, 83, 0.24)" stroke="#fae09b" strokeWidth="2.8" filter="url(#softGlow)" />
          <circle cx="175" cy="175" r="64" fill="rgba(111, 178, 247, 0.22)" stroke="#7cb8e8" strokeWidth="2.8" />
          {/* Gift stream from Host to Guest */}
          <line x1="396" y1="158" x2="246" y2="158" stroke="#fae09b" strokeWidth="3.5" />
          <polygon points="238,158 252,150 252,166" fill="#fae09b" />
          {/* Return joy from Guest to Host in Step 2+ */}
          {activeStep >= 1 && (
            <g className="svg-fade-in">
              <line x1="244" y1="196" x2="394" y2="196" stroke="#7cb8e8" strokeWidth="3.5" />
              <polygon points="402,196 388,188 388,204" fill="#cde5ff" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="465" y="172" textAnchor="middle" fill="#fff8de" fontSize="14.5" fontWeight="800">בעל הבית</text>
              <text x="465" y="192" textAnchor="middle" fill="#fae09b" fontSize="11">מגיש סעודה באהבה</text>
              <text x="175" y="172" textAnchor="middle" fill="#e6f2ff" fontSize="14.5" fontWeight="800">האורח</text>
              <text x="175" y="192" textAnchor="middle" fill="#cde5ff" fontSize="11">
                {activeStep === 0 ? 'מסרב מבושה (מסך)' : 'אוכל לשמח את המארח'}
              </text>
              <text x="320" y="336" textAnchor="middle" fill="#fae2a2" fontSize="13.5" fontWeight="700">
                קבלה על מנת להשפיע: האורח נהנה מהסעודה כדי לשמח את בעל הבית!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 3 OT 3: BITUSH REFINING ==================== */}
      {diagramId === 'p3-bitush-refining' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect
            x="210"
            y={activeStep === 0 ? 250 : activeStep === 1 ? 165 : 78}
            width="220"
            height="46"
            rx="16"
            fill={activeStep >= 2 ? 'rgba(255, 248, 220, 0.35)' : 'rgba(244, 197, 83, 0.2)'}
            stroke="#fae09b"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'y 0.7s ease' }}
          />
          {showLabels && (
            <g>
              <text
                x="320"
                y={activeStep === 0 ? 278 : activeStep === 1 ? 193 : 106}
                textAnchor="middle"
                fill="#fff8de"
                fontSize="14"
                fontWeight="800"
                style={{ transition: 'y 0.7s ease' }}
              >
                {activeStep === 0
                  ? 'מסך בעביות מלאה'
                  : activeStep === 1
                  ? 'הזדככות — שחרור העביות'
                  : 'מסך זך עולה אל השורש'}
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הביטוש שוטף את העביות ומעלה את המסך המזוכך חזרה אל הראש
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 3 OT 4: GROWING CAPACITY ==================== */}
      {diagramId === 'p3-growing-capacity' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { label: 'מחזור א׳ + רשימו', cx: 470, cy: 245, r: 42, min: 0 },
            { label: 'מחזור ב׳ + רשימו', cx: 320, cy: 190, r: 58, min: 1 },
            { label: 'מחזור ג׳ (כלי רחב)', cx: 165, cy: 135, r: 74, min: 2 },
          ].map((c) => (
            <g key={c.label} opacity={activeStep >= c.min ? 1 : 0.22} style={{ transition: 'opacity 0.55s ease' }}>
              <circle cx={c.cx} cy={c.cy} r={c.r} fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2.4" filter="url(#softGlow)" />
              {showLabels && (
                <text x={c.cx} y={c.cy + 4} textAnchor="middle" fill="#fff8de" fontSize="11.5" fontWeight="700">{c.label}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              שום אור לא נאבד: כל מחזור משאיר ״רשימו״ המרחיב את יכולת ההכלה
            </text>
          )}
        </g>
      )}

      {/* ==================== P3 CH 4 OT 1: HIZDAKCHUT ASCENT ==================== */}
      {diagramId === 'p3-hizdakchut-ascent' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="180" y="28" width="280" height="58" rx="18" fill="url(#einSofGlow)" opacity="0.88" filter="url(#softGlow)" />
          <line x1="320" y1="286" x2="320" y2={activeStep === 0 ? 230 : activeStep === 1 ? 150 : 94} stroke="#fae09b" strokeWidth="5" strokeDasharray="8 5" style={{ transition: 'y2 0.7s ease' }} />
          <polygon points={activeStep >= 2 ? '320,86 310,104 330,104' : '320,142 310,160 330,160'} fill="#fff6d6" />
          <circle cx="320" cy="296" r="14" fill="rgba(111, 178, 247, 0.35)" stroke="#7cb8e8" strokeWidth="2.2" />
          {showLabels && (
            <g>
              <text x="320" y="62" textAnchor="middle" fill="#3a2104" fontSize="15" fontWeight="800">ראש הפרצוף (התחדשות וזיווג חדש)</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                נשימה רוחנית: הזדככות המסך מעלה את הרשימו לראש ומולידה פרצוף חדש
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 4 OT 2: GALGALTA TO AB ==================== */}
      {diagramId === 'p3-galgalta-to-ab' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          <rect x="375" y="64" width="165" height="225" rx="22" fill="rgba(255, 248, 220, 0.2)" stroke="#fff6d6" strokeWidth="2.6" filter="url(#softGlow)" />
          <g opacity={activeStep >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.55s ease' }}>
            <rect x="100" y="102" width="165" height="187" rx="22" fill="rgba(111, 178, 247, 0.2)" stroke="#7cb8e8" strokeWidth="2.6" filter="url(#softGlow)" />
          </g>
          {activeStep >= 1 && (
            <g className="svg-fade-in">
              <line x1="370" y1="176" x2="275" y2="176" stroke="#fae09b" strokeWidth="4" strokeDasharray="6 4" />
              <polygon points="266,176 282,167 282,185" fill="#fae09b" />
            </g>
          )}
          {showLabels && (
            <g>
              <text x="457" y="156" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">פרצוף גלגלתא</text>
              <text x="457" y="180" textAnchor="middle" fill="#fae09b" fontSize="12">קומת יחידה (בחינה ד׳)</text>
              <text x="182" y="182" textAnchor="middle" fill="#e6f2ff" fontSize="15" fontWeight="800">פרצוף ע״ב</text>
              <text x="182" y="206" textAnchor="middle" fill="#cde5ff" fontSize="12">קומת חיה (בחינה ג׳)</text>
              <text x="320" y="156" textAnchor="middle" fill="#fae09b" fontSize="11.5" fontWeight="700">רשימו</text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                מגלגלתא נולד ע״ב (ואחריו ס״ג, מ״ה, ב״ן) — הנגשת האור בהדרגה!
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P3 CH 4 OT 3: GATEWAY PART 4 ==================== */}
      {diagramId === 'p3-gateway-part4' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { name: 'טעמים', x: 505 },
            { name: 'נקודות', x: 382 },
            { name: 'תגין', x: 258 },
            { name: 'אותיות', x: 135 },
          ].map((item, i) => (
            <g key={item.name} opacity={activeStep >= 1 || i === 0 ? 1 : 0.3} style={{ transition: 'opacity 0.5s ease' }}>
              <circle cx={item.x} cy="186" r="46" fill="rgba(244, 197, 83, 0.16)" stroke="#fae09b" strokeWidth="2.4" filter="url(#softGlow)" />
              {showLabels && (
                <text x={item.x} y="191" textAnchor="middle" fill="#fff8de" fontSize="14" fontWeight="800">{item.name}</text>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <rect x="175" y="24" width="290" height="30" rx="15" fill="rgba(74, 222, 128, 0.16)" stroke="rgba(74, 222, 128, 0.5)" />
              <text x="320" y="44" textAnchor="middle" fill="#bbf7d0" fontSize="13" fontWeight="700">
                סיום חלק ג׳ — השער אל עולם העקודים (חלק ד׳)!
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                טעמים, נקודות, תגין ואותיות (טנת״א) — פירות ההתפשטות וההסתלקות
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
