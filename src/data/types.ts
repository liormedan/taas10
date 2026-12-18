export type VisualDiagramId =
  | 'ein-sof'
  | 'tzimtzum'
  | 'chalal'
  | 'igulim'
  | 'kav'
  | 'igulim-vs-yosher'
  | 'rosh-toch-sof'
  | 'or-makif-pnimi'
  | 'kav-in-igulim'
  | 'dual-governance'
  | 'adam-kadmon'
  | 'five-worlds'
  | 'soul-ascent'
  | 'seven-kings'
  | 'gadlut-light'
  | 'shvirat-hakelim'
  | 'sparks-fall'
  | 'tikkun-purpose'
  | 'p7-gar-vs-zat'
  | 'p7-achor-beachor'
  | 'p7-panim-bepanim'
  | 'p7-rosh-unbroken'
  | 'p7-pnimiut-chitzoniut'
  | 'p7-falling-order'
  | 'p7-malchut-survival'
  | 'p7-rapach-preservation'
  | 'p7-torah-kings-map'
  | 'p7-first-three-kings'
  | 'p7-last-four-kings'
  | 'p7-eighth-king-hadar'
  | 'p7-biya-formation'
  | 'p7-birur-man'
  | 'p7-gateway-atzilut'
  | 'p2-circles-first'
  | 'p2-ak-circles-line'
  | 'p2-nature-vs-choice'
  | 'p2-nested-spheres'
  | 'p2-keter-gap'
  | 'p2-ten-circle-levels'
  | 'p2-naranchai-lights'
  | 'p2-kli-to-light-fit'
  | 'p2-yosher-inside-igulim'
  | 'p2-inverse-relation'
  | 'p2-masach-measurement'
  | 'p2-rosh-toch-sof-ak'
  | 'p2-water-colored-glass'
  | 'p2-three-lines-root'
  | 'p2-gateway-part3'
  | 'p3-pnimi-makif-essence'
  | 'p3-masach-gate'
  | 'p3-makif-aspiration'
  | 'p3-two-illuminations'
  | 'p3-zachut-aviut'
  | 'p3-kabala-hashpaa'
  | 'p3-hashvaat-fit'
  | 'p3-vessel-limit'
  | 'p3-bitush-meeting'
  | 'p3-guest-host'
  | 'p3-bitush-refining'
  | 'p3-growing-capacity'
  | 'p3-hizdakchut-ascent'
  | 'p3-galgalta-to-ab'
  | 'p3-gateway-part4'
  | 'p4-akudim-one-kli'
  | 'p4-peh-de-ak'
  | 'p4-hitpashtut-1'
  | 'p4-histalkut-1'
  | 'p4-taamim'
  | 'p4-nekudot'
  | 'p4-tagin'
  | 'p4-otiyot-from-absence'
  | 'p4-mati-velo-mati'
  | 'p4-hitpashtut-2'
  | 'p4-ten-kelim-born'
  | 'p4-vessel-readiness'
  | 'p4-torah-scroll-tanta'
  | 'p4-akudim-summary'
  | 'p4-gateway-part5'
  | 'p5-five-partzufim-ak'
  | 'p5-halbasha-chain'
  | 'p5-stepped-attenuation'
  | 'p5-partzuf-roles'
  | 'p5-sag-bina-uniqueness'
  | 'p5-nekudot-desag-descent'
  | 'p5-bina-meets-malchut'
  | 'p5-below-tabur-awakening'
  | 'p5-rachamim-in-din'
  | 'p5-tzimtzum-b-prep'
  | 'p5-ma-and-bon'
  | 'p5-new-vs-old-world'
  | 'p5-ak-full-map'
  | 'p5-five-names-unity'
  | 'p5-gateway-part6'
  | `p6-${string}`
  | `p8-${string}`
  | `p9-${string}`
  | `p10-${string}`
  | `p11-${string}`
  | `p12-${string}`
  | `p13-${string}`
  | `p14-${string}`
  | `p15-${string}`
  | `p16-${string}`;

export interface TextSegment {
  text: string;
  /** Optional glossary term ID for interactive highlighting */
  termId?: string;
}

export interface CommentaryLink {
  id: string;
  quote: string;
  orPnimiTitle: string;
  orPnimiText: string;
  plainSummary: string;
  termIds?: string[];
}

export interface StepBreakdown {
  stepNumber: number;
  heading: string;
  explanation: string;
}

export interface SimpleExplanation {
  oneSentence: string;
  everydayAnalogy: {
    title: string;
    body: string;
  };
  steps: StepBreakdown[];
  keyTakeaways: string[];
  antiCorporealityNote: string;
}

export interface DiagramStepInfo {
  label: string;
  description: string;
}

export interface OtiyaDocument {
  id: string;
  letter: string;
  order: number;
  shortTitle: string;
  subtitle: string;
  ariSourceRef: string;
  ariText: TextSegment[];
  commentaries: CommentaryLink[];
  simpleExplanation: SimpleExplanation;
  visualDiagramId: VisualDiagramId;
  diagramSteps: DiagramStepInfo[];
  illustration: {
    src: string;
    alt: string;
    caption: string;
  };
  glossaryIds: string[];
}

export interface ChapterData {
  id: string;
  numberLabel: string;
  title: string;
  intro: string;
  otiyot: OtiyaDocument[];
}

export interface PartMeta {
  id: string;
  partNumber: number;
  hebrewNumber: string;
  title: string;
  subtitle: string;
  available: boolean;
  hasReviewLab?: boolean;
  reviewSubtitle?: string;
}

export interface PartData extends PartMeta {
  chapters: ChapterData[];
}

export interface HistaklutPillar {
  number: number;
  title: string;
  coreIdea: string;
  practicalTakeaway: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PartReviewData {
  partLabel: string;
  partSubtitle: string;
  pillars: HistaklutPillar[];
  questions: QuizQuestion[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  transliteration?: string;
  shortDef: string;
  simpleExplanation: string;
  analogy: string;
  category: 'אורות' | 'כלים' | 'תהליכים' | 'יסודות';
}
