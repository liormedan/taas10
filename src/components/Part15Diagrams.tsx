import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Part15DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

export const Part15Diagrams: React.FC<Part15DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  return (
    <>
      {/* ==================== P15 CH 1 OT 1: IBUR IN IMA ==================== */}
      {diagramId === 'p15-ibur-in-ima' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Outer protective womb of Ima (Bina) */}
          <ellipse
            cx="320"
            cy="185"
            rx="195"
            ry="120"
            fill="rgba(124, 184, 232, 0.14)"
            stroke="#7cb8e8"
            strokeWidth="2.8"
            filter="url(#softGlow)"
          />
          <ellipse
            cx="320"
            cy="185"
            rx="135"
            ry="82"
            fill="rgba(165, 180, 252, 0.12)"
            stroke="#a5b4fc"
            strokeWidth="1.8"
            strokeDasharray="6 5"
          />
          {/* Step 2: ZA seed entering in nullification */}
          <g
            opacity={activeStep >= 1 ? 1 : 0.22}
            style={{ transition: 'opacity 0.5s ease' }}
          >
            <circle
              cx="320"
              cy="190"
              r={activeStep >= 2 ? 48 : 34}
              fill="rgba(250, 224, 155, 0.26)"
              stroke="#fae09b"
              strokeWidth="2.6"
              filter="url(#softGlow)"
              style={{ transition: 'all 0.5s ease' }}
            />
          </g>
          {/* Step 3: Root of life radiating within */}
          <g
            opacity={activeStep >= 2 ? 1 : 0}
            style={{ transition: 'opacity 0.5s ease' }}
          >
            <circle cx="320" cy="190" r="18" fill="#fff6d6" filter="url(#softGlow)" />
            <line x1="255" y1="190" x2="275" y2="190" stroke="#fae09b" strokeWidth="2" />
            <line x1="365" y1="190" x2="385" y2="190" stroke="#fae09b" strokeWidth="2" />
            <line x1="320" y1="128" x2="320" y2="144" stroke="#fae09b" strokeWidth="2" />
            <line x1="320" y1="236" x2="320" y2="252" stroke="#fae09b" strokeWidth="2" />
          </g>
          {showLabels && (
            <g>
              <text x="320" y="92" textAnchor="middle" fill="#cde5ff" fontSize="14" fontWeight="800">
                מעי אמא (בינה — מרחב ההגנה)
              </text>
              <text x="320" y="195" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">
                ז״א
              </text>
              <text x="320" y="280" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">
                ביטול העצמיות ← קליטת שורש החיים
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שלב העיבור: זעיר אנפין נבנה בבטחה בתוך אור החסדים של אמא
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 1 OT 2: YENIKA KATNUT ==================== */}
      {diagramId === 'p15-yenika-katnut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Ima above */}
          <rect
            x="170"
            y="32"
            width="300"
            height="62"
            rx="18"
            fill="rgba(124, 184, 232, 0.22)"
            stroke="#7cb8e8"
            strokeWidth="2.4"
            filter="url(#softGlow)"
          />
          {/* Flowing Chesed streams (Step 2) */}
          <g
            opacity={activeStep >= 1 ? 1 : 0.18}
            style={{ transition: 'opacity 0.5s ease' }}
          >
            <rect x="235" y="94" width="12" height="72" fill="url(#kavBeam)" opacity="0.8" />
            <rect x="314" y="94" width="12" height="72" fill="url(#kavBeam)" opacity="0.95" />
            <rect x="393" y="94" width="12" height="72" fill="url(#kavBeam)" opacity="0.8" />
          </g>
          {/* Six Extremities (VAK) below */}
          <g
            opacity={activeStep >= 2 ? 1 : 0.45}
            style={{ transition: 'opacity 0.5s ease' }}
          >
            <rect
              x="120"
              y="166"
              width="400"
              height="136"
              rx="20"
              fill="rgba(165, 180, 252, 0.14)"
              stroke="#a5b4fc"
              strokeWidth="2.4"
            />
            {[
              { name: 'חסד', x: 440, y: 205 },
              { name: 'תפארת', x: 320, y: 205 },
              { name: 'גבורה', x: 200, y: 205 },
              { name: 'נצח', x: 440, y: 262 },
              { name: 'יסוד', x: 320, y: 262 },
              { name: 'הוד', x: 200, y: 262 },
            ].map((s) => (
              <g key={s.name}>
                <rect
                  x={s.x - 42}
                  y={s.y - 18}
                  width="84"
                  height="36"
                  rx="10"
                  fill="rgba(124, 184, 232, 0.24)"
                  stroke="#93c5fd"
                  strokeWidth="1.6"
                />
                {showLabels && (
                  <text x={s.x} y={s.y + 5} textAnchor="middle" fill="#e0f2fe" fontSize="12.5" fontWeight="700">
                    {s.name}
                  </text>
                )}
              </g>
            ))}
          </g>
          {showLabels && (
            <g>
              <text x="320" y="68" textAnchor="middle" fill="#e0f2fe" fontSize="14.5" fontWeight="800">
                אמא — מקור אור החסדים המזין
              </text>
              <text x="320" y="136" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                יניקת אור חסדים
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                שלב היניקה (קטנות): ששת הקצוות (ו״ק) מתחזקים באור החסדים
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 1 OT 3: SPIRITUAL GROWTH STAGES ==================== */}
      {diagramId === 'p15-spiritual-growth-stages' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {[
            { title: '1. עיבור', sub: 'ביטול ושורש', x: 515, h: 105, c: '#a5b4fc', min: 0 },
            { title: '2. יניקה', sub: 'חסדים ויציבות', x: 320, h: 168, c: '#7cb8e8', min: 1 },
            { title: '3. מוחין', sub: 'גדלות וחב״ד', x: 125, h: 235, c: '#fae09b', min: 2 },
          ].map((st) => {
            const y = 300 - st.h;
            return (
              <g
                key={st.title}
                opacity={activeStep >= st.min ? 1 : 0.22}
                style={{ transition: 'opacity 0.5s ease' }}
              >
                <rect
                  x={st.x - 74}
                  y={y}
                  width="148"
                  height={st.h}
                  rx="16"
                  fill="rgba(255,255,255,0.07)"
                  stroke={st.c}
                  strokeWidth="2.6"
                  filter={activeStep >= st.min ? 'url(#softGlow)' : undefined}
                />
                {showLabels && (
                  <g>
                    <text x={st.x} y={y + 34} textAnchor="middle" fill={st.c} fontSize="15" fontWeight="800">
                      {st.title}
                    </text>
                    <text x={st.x} y={y + 60} textAnchor="middle" fill="#e2e8f0" fontSize="12">
                      {st.sub}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          {/* Progression lines */}
          <line x1="438" y1="245" x2="398" y2="220" stroke="#93c5fd" strokeWidth="2.2" opacity={activeStep >= 1 ? 1 : 0.2} />
          <line x1="242" y1="210" x2="202" y2="180" stroke="#fae09b" strokeWidth="2.2" opacity={activeStep >= 2 ? 1 : 0.2} />
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              חוק הצמיחה הרוחני: עיבור ← יניקה ← מוחין (בלי דילוגים)
            </text>
          )}
        </g>
      )}

      {/* ==================== P15 CH 2 OT 1: MOCHIN FROM YISSUT ==================== */}
      {diagramId === 'p15-mochin-from-yissut' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* YISSUT source */}
          <rect
            x="160"
            y="26"
            width="320"
            height="64"
            rx="18"
            fill="rgba(250, 224, 155, 0.2)"
            stroke="#fae09b"
            strokeWidth="2.6"
            filter="url(#softGlow)"
          />
          {/* 3 Mochin beams descending (Step 2) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="444" y="90" width="12" height="72" fill="url(#kavBeam)" />
            <rect x="314" y="90" width="12" height="72" fill="url(#kavBeam)" />
            <rect x="184" y="90" width="12" height="72" fill="url(#kavBeam)" />
          </g>
          {/* Head of ZA with ChaBaD (Step 3) */}
          <g opacity={activeStep >= 2 ? 1 : 0.35} style={{ transition: 'opacity 0.5s ease' }}>
            <rect
              x="125"
              y="162"
              width="390"
              height="138"
              rx="22"
              fill="rgba(255, 246, 214, 0.14)"
              stroke="#fff6d6"
              strokeWidth="2.6"
              filter="url(#softGlow)"
            />
            {[
              { name: 'חכמה', sub: 'קו ימין', x: 450, c: '#fae09b' },
              { name: 'דעת', sub: 'קו אמצע', x: 320, c: '#fff6d6' },
              { name: 'בינה', sub: 'קו שמאל', x: 190, c: '#7cb8e8' },
            ].map((m) => (
              <g key={m.name}>
                <circle cx={m.x} cy="222" r="38" fill="rgba(255,255,255,0.08)" stroke={m.c} strokeWidth="2.4" />
                {showLabels && (
                  <g>
                    <text x={m.x} y="219" textAnchor="middle" fill={m.c} fontSize="14.5" fontWeight="800">
                      {m.name}
                    </text>
                    <text x={m.x} y="238" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                      {m.sub}
                    </text>
                  </g>
                )}
              </g>
            ))}
          </g>
          {showLabels && (
            <g>
              <text x="320" y="64" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                ישסו״ת (ישראל סבא ותבונה)
              </text>
              <text x="320" y="132" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                הורדת מוחין דגדלות
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                קבלת מוחין מישסו״ת: חכמה, בינה ודעת מתלבשים בראש ז״א
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 2 OT 2: VAV KETZAVOT EXPANSION ==================== */}
      {diagramId === 'p15-vav-ketzavot-expansion' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Daat hub at top */}
          <circle
            cx="320"
            cy="64"
            r="34"
            fill="rgba(255, 246, 214, 0.25)"
            stroke="#fff6d6"
            strokeWidth="2.5"
            filter="url(#softGlow)"
          />
          {/* Central beam */}
          <rect
            x="315"
            y="98"
            width="10"
            height={activeStep >= 2 ? 195 : activeStep >= 1 ? 105 : 40}
            fill="url(#kavBeam)"
            style={{ transition: 'height 0.5s ease' }}
          />
          {/* ChaGaT row (Step 2) */}
          {[
            { name: 'חסד', x: 480, y: 158, min: 1 },
            { name: 'תפארת', x: 320, y: 172, min: 1 },
            { name: 'גבורה', x: 160, y: 158, min: 1 },
            { name: 'נצח', x: 460, y: 256, min: 2 },
            { name: 'יסוד', x: 320, y: 274, min: 2 },
            { name: 'הוד', x: 180, y: 256, min: 2 },
          ].map((s) => {
            const expanded = activeStep >= s.min;
            return (
              <g key={s.name} opacity={expanded ? 1 : 0.28} style={{ transition: 'opacity 0.5s ease' }}>
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={expanded ? 34 : 22}
                  fill={expanded ? 'rgba(250, 224, 155, 0.22)' : 'rgba(148, 163, 184, 0.14)'}
                  stroke={expanded ? '#fae09b' : '#94a3b8'}
                  strokeWidth="2.4"
                  filter={expanded ? 'url(#softGlow)' : undefined}
                  style={{ transition: 'all 0.5s ease' }}
                />
                {showLabels && (
                  <text x={s.x} y={s.y + 5} textAnchor="middle" fill="#fff8de" fontSize="13.5" fontWeight="800">
                    {s.name}
                  </text>
                )}
              </g>
            );
          })}
          {showLabels && (
            <g>
              <text x="320" y="69" textAnchor="middle" fill="#fff6d6" fontSize="14" fontWeight="800">
                דעת
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                התרחבות ששת הקצוות (חג״ת נה״י) להארה מלאה בגדלות ז״א
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 2 OT 3: VAK VS GAR ==================== */}
      {diagramId === 'p15-vak-vs-gar' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Right side: VAK (Katnut) */}
          <g opacity={activeStep >= 0 ? 1 : 0.3}>
            <rect
              x="365"
              y="128"
              width="215"
              height="172"
              rx="18"
              fill="rgba(124, 184, 232, 0.18)"
              stroke="#7cb8e8"
              strokeWidth="2.5"
            />
            {showLabels && (
              <g>
                <text x="472" y="168" textAnchor="middle" fill="#cde5ff" fontSize="16" fontWeight="800">
                  ו״ק (קטנות)
                </text>
                <text x="472" y="202" textAnchor="middle" fill="#e2e8f0" fontSize="12.5">
                  ששה קצוות (חג״ת נה״י)
                </text>
                <text x="472" y="232" textAnchor="middle" fill="#93c5fd" fontSize="12.5" fontWeight="700">
                  אור חסדים מגן ומזין
                </text>
                <text x="472" y="264" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">
                  יציבות והכנת הכלים
                </text>
              </g>
            )}
          </g>
          {/* Left side: GAR + VAK (Gadlut) */}
          <g opacity={activeStep >= 1 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
            {/* GAR Crown */}
            <rect
              x="60"
              y="44"
              width="215"
              height="76"
              rx="18"
              fill="rgba(250, 224, 155, 0.28)"
              stroke="#fae09b"
              strokeWidth="2.8"
              filter="url(#softGlow)"
            />
            {/* Illuminated VAK underneath */}
            <rect
              x="60"
              y="128"
              width="215"
              height="172"
              rx="18"
              fill={activeStep >= 2 ? 'rgba(250, 224, 155, 0.16)' : 'rgba(124, 184, 232, 0.16)'}
              stroke={activeStep >= 2 ? '#fae09b' : '#7cb8e8'}
              strokeWidth="2.5"
              style={{ transition: 'all 0.5s ease' }}
            />
            {showLabels && (
              <g>
                <text x="167" y="76" textAnchor="middle" fill="#fff6d6" fontSize="15.5" fontWeight="800">
                  ג״ר (מוחין דחב״ד)
                </text>
                <text x="167" y="102" textAnchor="middle" fill="#fae09b" fontSize="12">
                  גילוי אור החכמה
                </text>
                <text x="167" y="172" textAnchor="middle" fill="#fff8de" fontSize="15" fontWeight="800">
                  גדלות שלמה
                </text>
                <text x="167" y="206" textAnchor="middle" fill="#fae09b" fontSize="12.5" fontWeight="700">
                  חכמה המתלבשת בחסדים
                </text>
                <text x="167" y="242" textAnchor="middle" fill="#e2e8f0" fontSize="12">
                  עשר ספירות מאירות
                </text>
              </g>
            )}
          </g>
          {/* Arrow from VAK to GAR */}
          <line x1="352" y1="210" x2="290" y2="210" stroke="#fae09b" strokeWidth="3" opacity={activeStep >= 1 ? 1 : 0.2} />
          {showLabels && (
            <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
              ו״ק (אור חסדים בלבד) ← ג״ר (אור חכמה המתלבש בתוך החסדים)
            </text>
          )}
        </g>
      )}

      {/* ==================== P15 CH 3 OT 1: NUKVA POINT & ACHOR ==================== */}
      {diagramId === 'p15-nukva-point-achor' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Tall ZA pillar */}
          <rect
            x="335"
            y="48"
            width="145"
            height="245"
            rx="22"
            fill="rgba(250, 224, 155, 0.22)"
            stroke="#fae09b"
            strokeWidth="2.6"
            filter="url(#softGlow)"
          />
          {/* Nukva: point -> growing back-to-back */}
          <g style={{ transition: 'all 0.5s ease' }}>
            {activeStep === 0 && (
              <circle
                cx="220"
                cy="255"
                r="22"
                fill="rgba(165, 180, 252, 0.35)"
                stroke="#a5b4fc"
                strokeWidth="2.5"
                filter="url(#softGlow)"
              />
            )}
            {activeStep >= 1 && (
              <rect
                x="195"
                y={activeStep >= 2 ? 135 : 195}
                width="125"
                height={activeStep >= 2 ? 158 : 98}
                rx="18"
                fill="rgba(165, 180, 252, 0.22)"
                stroke="#a5b4fc"
                strokeWidth="2.5"
                style={{ transition: 'all 0.5s ease' }}
              />
            )}
          </g>
          {/* Back-to-back indirect glow */}
          <line
            x1="335"
            y1="230"
            x2="320"
            y2="230"
            stroke="#93c5fd"
            strokeWidth="4"
            opacity={activeStep >= 1 ? 1 : 0}
          />
          {showLabels && (
            <g>
              <text x="407" y="100" textAnchor="middle" fill="#fff6d6" fontSize="15.5" fontWeight="800">
                זעיר אנפין
              </text>
              <text x="407" y="128" textAnchor="middle" fill="#fae09b" fontSize="12">
                קומה שלמה בגדלות
              </text>
              <text
                x={activeStep === 0 ? 220 : 257}
                y={activeStep === 0 ? 215 : 235}
                textAnchor="middle"
                fill="#e0e7ff"
                fontSize="14"
                fontWeight="800"
              >
                {activeStep === 0 ? 'נקודה אחת' : 'נוקבא (אחור באחור)'}
              </text>
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הנוקבא מתחילה כנקודה אחת ומתחזקת בהארה מגנה מאחורי ז״א
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 3 OT 2: NESIRA SEPARATION ==================== */}
      {diagramId === 'p15-nesira-separation' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* ZA shifting right as separation occurs */}
          <rect
            x={activeStep === 0 ? 324 : activeStep === 1 ? 355 : 395}
            y="54"
            width="145"
            height="236"
            rx="20"
            fill="rgba(250, 224, 155, 0.22)"
            stroke="#fae09b"
            strokeWidth="2.6"
            style={{ transition: 'all 0.55s ease' }}
          />
          {/* Nukva shifting left to independence */}
          <rect
            x={activeStep === 0 ? 171 : activeStep === 1 ? 140 : 100}
            y="84"
            width="145"
            height="206"
            rx="20"
            fill="rgba(165, 180, 252, 0.22)"
            stroke="#a5b4fc"
            strokeWidth="2.6"
            style={{ transition: 'all 0.55s ease' }}
          />
          {/* Nesira light line in center */}
          <rect
            x="315"
            y="42"
            width="10"
            height="260"
            fill="url(#kavBeam)"
            opacity={activeStep >= 1 ? 0.95 : 0}
            filter="url(#softGlow)"
            style={{ transition: 'opacity 0.5s ease' }}
          />
          {showLabels && (
            <g>
              <text
                x={activeStep === 0 ? 396 : activeStep === 1 ? 427 : 467}
                y="165"
                textAnchor="middle"
                fill="#fff6d6"
                fontSize="15"
                fontWeight="800"
              >
                זעיר אנפין
              </text>
              <text
                x={activeStep === 0 ? 243 : activeStep === 1 ? 212 : 172}
                y="185"
                textAnchor="middle"
                fill="#e0e7ff"
                fontSize="15"
                fontWeight="800"
              >
                נוקבא
              </text>
              {activeStep >= 1 && (
                <text x="320" y="34" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">
                  סוד הנסירה
                </text>
              )}
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                הנסירה מפרידה את התלות הפסיבית ומעניקה לנוקבא עצמאות מלאה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 3 OT 3: BINYAN NUKVA TEN SEFIROT ==================== */}
      {diagramId === 'p15-binyan-nukva-ten' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* ZA full 10 sefirot */}
          <rect
            x="375"
            y="46"
            width="170"
            height="252"
            rx="22"
            fill="rgba(250, 224, 155, 0.2)"
            stroke="#fae09b"
            strokeWidth="2.6"
            filter="url(#softGlow)"
          />
          {/* Nukva expanding from point to equal full height */}
          <rect
            x="95"
            y={activeStep === 0 ? 246 : activeStep === 1 ? 140 : 46}
            width="170"
            height={activeStep === 0 ? 52 : activeStep === 1 ? 158 : 252}
            rx="22"
            fill="rgba(165, 180, 252, 0.22)"
            stroke="#c4b5fd"
            strokeWidth="2.6"
            filter={activeStep >= 2 ? 'url(#softGlow)' : undefined}
            style={{ transition: 'all 0.55s ease' }}
          />
          {/* Equal height indicator line in step 3 */}
          <line
            x1="95"
            y1="46"
            x2="545"
            y2="46"
            stroke="#fff6d6"
            strokeWidth="1.8"
            strokeDasharray="6 5"
            opacity={activeStep >= 2 ? 0.9 : 0}
            style={{ transition: 'opacity 0.5s ease' }}
          />
          {showLabels && (
            <g>
              <text x="460" y="130" textAnchor="middle" fill="#fff6d6" fontSize="15.5" fontWeight="800">
                זעיר אנפין
              </text>
              <text x="460" y="162" textAnchor="middle" fill="#fae09b" fontSize="12.5">
                עשר ספירות שלמות
              </text>
              <text
                x="180"
                y={activeStep === 0 ? 277 : activeStep === 1 ? 210 : 130}
                textAnchor="middle"
                fill="#ede9fe"
                fontSize="15"
                fontWeight="800"
              >
                {activeStep === 0 ? 'נקודה אחת' : 'נוקבא בבניינה'}
              </text>
              {activeStep >= 2 && (
                <text x="180" y="162" textAnchor="middle" fill="#c4b5fd" fontSize="12.5">
                  עשר ספירות שוות לז״א
                </text>
              )}
              {activeStep >= 2 && (
                <text x="320" y="34" textAnchor="middle" fill="#fff6d6" fontSize="13" fontWeight="800">
                  שוויון קומה מלא
                </text>
              )}
              <text x="320" y="348" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                בניין הנוקבא: מנקודה אחת לפרצוף שלם של עשר ספירות השווה לז״א
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 4 OT 1: PANIM BEPANIM ZIVUG ==================== */}
      {diagramId === 'p15-panim-bepanim-zivug' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* ZA on right facing left */}
          <rect
            x="395"
            y="48"
            width="160"
            height="210"
            rx="22"
            fill="rgba(250, 224, 155, 0.24)"
            stroke="#fae09b"
            strokeWidth="2.8"
            filter="url(#softGlow)"
          />
          {/* Nukva on left facing right */}
          <rect
            x="85"
            y="48"
            width="160"
            height="210"
            rx="22"
            fill="rgba(124, 184, 232, 0.24)"
            stroke="#7cb8e8"
            strokeWidth="2.8"
            filter="url(#softGlow)"
          />
          {/* Face-to-face radiant bridge (Step 2) */}
          <g opacity={activeStep >= 1 ? 1 : 0.15} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="245" y1="120" x2="395" y2="120" stroke="#fae09b" strokeWidth="4" filter="url(#softGlow)" />
            <line x1="245" y1="154" x2="395" y2="154" stroke="#fff6d6" strokeWidth="5" filter="url(#softGlow)" />
            <line x1="245" y1="188" x2="395" y2="188" stroke="#7cb8e8" strokeWidth="4" filter="url(#softGlow)" />
            <circle cx="320" cy="154" r="24" fill="#fff6d6" opacity="0.9" filter="url(#softGlow)" />
          </g>
          {/* Souls & abundance flowing down (Step 3) */}
          <g opacity={activeStep >= 2 ? 1 : 0} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="314" y="178" width="12" height="118" fill="url(#kavBeam)" />
            <circle cx="275" cy="285" r="7" fill="#fae09b" filter="url(#softGlow)" />
            <circle cx="320" cy="296" r="9" fill="#fff6d6" filter="url(#softGlow)" />
            <circle cx="365" cy="285" r="7" fill="#7cb8e8" filter="url(#softGlow)" />
          </g>
          {showLabels && (
            <g>
              <text x="475" y="145" textAnchor="middle" fill="#fff6d6" fontSize="15.5" fontWeight="800">
                זעיר אנפין
              </text>
              <text x="475" y="172" textAnchor="middle" fill="#fae09b" fontSize="12">
                משפיע בגדלות
              </text>
              <text x="165" y="145" textAnchor="middle" fill="#e0f2fe" fontSize="15.5" fontWeight="800">
                נוקבא דז״א
              </text>
              <text x="165" y="172" textAnchor="middle" fill="#93c5fd" fontSize="12">
                מקבלת להשפיע
              </text>
              <text x="320" y="92" textAnchor="middle" fill="#fff6d6" fontSize="13.5" fontWeight="800">
                פנים בפנים
              </text>
              {activeStep >= 2 && (
                <text x="320" y="322" textAnchor="middle" fill="#cde5ff" fontSize="12.5" fontWeight="700">
                  הולדת נשמות ושפע לעולמות
                </text>
              )}
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                החזרה פנים בפנים: זיווג זו״ן המוליד נשמות וברכה לכל הבריאה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 4 OT 2: YICHUD KUDSHA & SHECHINA ==================== */}
      {diagramId === 'p15-yichud-kudsha-shechina' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Overlapping unity circles */}
          <circle
            cx={activeStep >= 2 ? 355 : 410}
            cy="165"
            r="98"
            fill="rgba(250, 224, 155, 0.22)"
            stroke="#fae09b"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'all 0.6s ease' }}
          />
          <circle
            cx={activeStep >= 2 ? 285 : 230}
            cy="165"
            r="98"
            fill="rgba(124, 184, 232, 0.22)"
            stroke="#7cb8e8"
            strokeWidth="2.8"
            filter="url(#softGlow)"
            style={{ transition: 'all 0.6s ease' }}
          />
          {/* Awakening from below (Step 2+) */}
          <g opacity={activeStep >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.5s ease' }}>
            <rect x="315" y="245" width="10" height="65" fill="url(#kavBeam)" />
          </g>
          {/* Radiant center halo (Step 3) */}
          <circle
            cx="320"
            cy="165"
            r="36"
            fill="rgba(255, 248, 220, 0.42)"
            stroke="#fff6d6"
            strokeWidth="2"
            opacity={activeStep >= 2 ? 1 : 0}
            filter="url(#softGlow)"
            style={{ transition: 'opacity 0.5s ease' }}
          />
          {showLabels && (
            <g>
              <text
                x={activeStep >= 2 ? 402 : 410}
                y="158"
                textAnchor="middle"
                fill="#fff6d6"
                fontSize="14"
                fontWeight="800"
              >
                קודשא בריך הוא
              </text>
              <text
                x={activeStep >= 2 ? 402 : 410}
                y="180"
                textAnchor="middle"
                fill="#fae09b"
                fontSize="11.5"
              >
                (זעיר אנפין)
              </text>
              <text
                x={activeStep >= 2 ? 238 : 230}
                y="158"
                textAnchor="middle"
                fill="#e0f2fe"
                fontSize="14"
                fontWeight="800"
              >
                שכינתיה
              </text>
              <text
                x={activeStep >= 2 ? 238 : 230}
                y="180"
                textAnchor="middle"
                fill="#93c5fd"
                fontSize="11.5"
              >
                (נוקבא — מלכות)
              </text>
              <text x="320" y="324" textAnchor="middle" fill="#cbd5e1" fontSize="12">
                התעוררות מלמטה (מעשים טובים ותפילה)
              </text>
              <text x="320" y="352" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                ייחוד קודשא בריך הוא ושכינתיה — אחדות הבורא והבריאה
              </text>
            </g>
          )}
        </g>
      )}

      {/* ==================== P15 CH 4 OT 3: GATEWAY TO PART 16 BIYA ==================== */}
      {diagramId === 'p15-gateway-part16-biya' && (
        <g>
          <rect x="0" y="0" width="640" height="380" fill="url(#chalalVoid)" />
          {/* Atzilut ZON box at top */}
          <rect
            x="110"
            y="24"
            width="420"
            height="72"
            rx="18"
            fill="rgba(250, 224, 155, 0.24)"
            stroke="#fae09b"
            strokeWidth="2.8"
            filter="url(#softGlow)"
          />
          {/* Parsa boundary (Step 2) */}
          <g opacity={activeStep >= 1 ? 1 : 0.25} style={{ transition: 'opacity 0.5s ease' }}>
            <line x1="70" y1="126" x2="570" y2="126" stroke="#c4b5fd" strokeWidth="2.6" strokeDasharray="8 6" />
            <rect x="314" y="96" width="12" height="205" fill="url(#kavBeam)" opacity={activeStep >= 2 ? 0.95 : 0.45} />
          </g>
          {/* Three worlds of BIYA below (Step 3) */}
          {[
            { name: 'עולם הבריאה (ב׳)', y: 150, c: '#a5b4fc' },
            { name: 'עולם היצירה (י׳)', y: 206, c: '#7cb8e8' },
            { name: 'עולם העשייה (ע׳)', y: 262, c: '#94a3b8' },
          ].map((w) => (
            <g key={w.name} opacity={activeStep >= 2 ? 1 : 0.22} style={{ transition: 'opacity 0.5s ease' }}>
              <rect
                x="150"
                y={w.y}
                width="340"
                height="44"
                rx="12"
                fill="rgba(255,255,255,0.07)"
                stroke={w.c}
                strokeWidth="2.2"
              />
              {showLabels && (
                <text x="320" y={w.y + 27} textAnchor="middle" fill={w.c} fontSize="14" fontWeight="800">
                  {w.name}
                </text>
              )}
            </g>
          ))}
          {showLabels && (
            <g>
              <text x="320" y="55" textAnchor="middle" fill="#fff6d6" fontSize="15" fontWeight="800">
                עולם האצילות — זו״ן פנים בפנים
              </text>
              <text x="320" y="79" textAnchor="middle" fill="#fae09b" fontSize="12">
                שיא חלק ט״ו: מקור החיים והנשמות
              </text>
              <text x="320" y="118" textAnchor="middle" fill="#e9d5ff" fontSize="11.5" fontWeight="700">
                הפרסא — השער אל עולמות בי״ע
              </text>
              <text x="320" y="346" textAnchor="middle" fill="#fae2a2" fontSize="13" fontWeight="700">
                השער לחלק ט״ז: שפע זו״ן דאצילות מחייה את עולמות בי״ע
              </text>
            </g>
          )}
        </g>
      )}
    </>
  );
};
