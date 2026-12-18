import { ChapterData, PartReviewData } from '../types';
import { PARTS_META } from '../catalog';

const chaptersCache = new Map<string, ChapterData[]>();
const reviewCache = new Map<string, PartReviewData>();

export async function loadPartChapters(partId: string): Promise<ChapterData[]> {
  const cached = chaptersCache.get(partId);
  if (cached) return cached;

  let chapters: ChapterData[] = [];

  switch (partId) {
    case 'part-1': {
      const [{ PART1_CHAPTER1 }, { PART1_CHAPTER2 }, { PART1_CHAPTER3 }, { PART1_CHAPTER4 }] =
        await Promise.all([
          import('./part-01/ch-01'),
          import('./part-01/ch-02'),
          import('./part-01/ch-03'),
          import('./part-01/ch-04'),
        ]);
      chapters = [PART1_CHAPTER1, PART1_CHAPTER2, PART1_CHAPTER3, PART1_CHAPTER4];
      break;
    }
    case 'part-2': {
      const [{ PART2_CHAPTER1 }, { PART2_CHAPTER2 }, { PART2_CHAPTER3 }, { PART2_CHAPTER4 }] =
        await Promise.all([
          import('./part-02/ch-01'),
          import('./part-02/ch-02'),
          import('./part-02/ch-03'),
          import('./part-02/ch-04'),
        ]);
      chapters = [PART2_CHAPTER1, PART2_CHAPTER2, PART2_CHAPTER3, PART2_CHAPTER4];
      break;
    }
    case 'part-3': {
      const [{ PART3_CHAPTER1 }, { PART3_CHAPTER2 }, { PART3_CHAPTER3 }, { PART3_CHAPTER4 }] =
        await Promise.all([
          import('./part-03/ch-01'),
          import('./part-03/ch-02'),
          import('./part-03/ch-03'),
          import('./part-03/ch-04'),
        ]);
      chapters = [PART3_CHAPTER1, PART3_CHAPTER2, PART3_CHAPTER3, PART3_CHAPTER4];
      break;
    }
    case 'part-4': {
      const [{ PART4_CHAPTER1 }, { PART4_CHAPTER2 }, { PART4_CHAPTER3 }, { PART4_CHAPTER4 }] =
        await Promise.all([
          import('./part-04/ch-01'),
          import('./part-04/ch-02'),
          import('./part-04/ch-03'),
          import('./part-04/ch-04'),
        ]);
      chapters = [PART4_CHAPTER1, PART4_CHAPTER2, PART4_CHAPTER3, PART4_CHAPTER4];
      break;
    }
    case 'part-5': {
      const [{ PART5_CHAPTER1 }, { PART5_CHAPTER2 }, { PART5_CHAPTER3 }, { PART5_CHAPTER4 }] =
        await Promise.all([
          import('./part-05/ch-01'),
          import('./part-05/ch-02'),
          import('./part-05/ch-03'),
          import('./part-05/ch-04'),
        ]);
      chapters = [PART5_CHAPTER1, PART5_CHAPTER2, PART5_CHAPTER3, PART5_CHAPTER4];
      break;
    }
    case 'part-6': {
      const [{ PART6_CHAPTER1 }, { PART6_CHAPTER2 }, { PART6_CHAPTER3 }, { PART6_CHAPTER4 }] =
        await Promise.all([
          import('./part-06/ch-01'),
          import('./part-06/ch-02'),
          import('./part-06/ch-03'),
          import('./part-06/ch-04'),
        ]);
      chapters = [PART6_CHAPTER1, PART6_CHAPTER2, PART6_CHAPTER3, PART6_CHAPTER4];
      break;
    }
    case 'part-7': {
      const [
        { PART7_CHAPTER1 },
        { PART7_CHAPTER2 },
        { PART7_CHAPTER3 },
        { PART7_CHAPTER4 },
        { PART7_CHAPTER5 },
      ] = await Promise.all([
        import('./part-07/ch-01'),
        import('./part-07/ch-02'),
        import('./part-07/ch-03'),
        import('./part-07/ch-04'),
        import('./part-07/ch-05'),
      ]);
      chapters = [
        PART7_CHAPTER1,
        PART7_CHAPTER2,
        PART7_CHAPTER3,
        PART7_CHAPTER4,
        PART7_CHAPTER5,
      ];
      break;
    }
    case 'part-8': {
      const [{ PART8_CHAPTER1 }, { PART8_CHAPTER2 }, { PART8_CHAPTER3 }, { PART8_CHAPTER4 }] =
        await Promise.all([
          import('./part-08/ch-01'),
          import('./part-08/ch-02'),
          import('./part-08/ch-03'),
          import('./part-08/ch-04'),
        ]);
      chapters = [PART8_CHAPTER1, PART8_CHAPTER2, PART8_CHAPTER3, PART8_CHAPTER4];
      break;
    }
    case 'part-9': {
      const [{ PART9_CHAPTER1 }, { PART9_CHAPTER2 }, { PART9_CHAPTER3 }, { PART9_CHAPTER4 }] =
        await Promise.all([
          import('./part-09/ch-01'),
          import('./part-09/ch-02'),
          import('./part-09/ch-03'),
          import('./part-09/ch-04'),
        ]);
      chapters = [PART9_CHAPTER1, PART9_CHAPTER2, PART9_CHAPTER3, PART9_CHAPTER4];
      break;
    }
    case 'part-10': {
      const [{ PART10_CHAPTER1 }, { PART10_CHAPTER2 }, { PART10_CHAPTER3 }, { PART10_CHAPTER4 }] =
        await Promise.all([
          import('./part-10/ch-01'),
          import('./part-10/ch-02'),
          import('./part-10/ch-03'),
          import('./part-10/ch-04'),
        ]);
      chapters = [PART10_CHAPTER1, PART10_CHAPTER2, PART10_CHAPTER3, PART10_CHAPTER4];
      break;
    }
    case 'part-11': {
      const [{ PART11_CHAPTER1 }, { PART11_CHAPTER2 }, { PART11_CHAPTER3 }, { PART11_CHAPTER4 }] =
        await Promise.all([
          import('./part-11/ch-01'),
          import('./part-11/ch-02'),
          import('./part-11/ch-03'),
          import('./part-11/ch-04'),
        ]);
      chapters = [PART11_CHAPTER1, PART11_CHAPTER2, PART11_CHAPTER3, PART11_CHAPTER4];
      break;
    }
    case 'part-12': {
      const [{ PART12_CHAPTER1 }, { PART12_CHAPTER2 }, { PART12_CHAPTER3 }, { PART12_CHAPTER4 }] =
        await Promise.all([
          import('./part-12/ch-01'),
          import('./part-12/ch-02'),
          import('./part-12/ch-03'),
          import('./part-12/ch-04'),
        ]);
      chapters = [PART12_CHAPTER1, PART12_CHAPTER2, PART12_CHAPTER3, PART12_CHAPTER4];
      break;
    }
    case 'part-13': {
      const [{ PART13_CHAPTER1 }, { PART13_CHAPTER2 }, { PART13_CHAPTER3 }, { PART13_CHAPTER4 }] =
        await Promise.all([
          import('./part-13/ch-01'),
          import('./part-13/ch-02'),
          import('./part-13/ch-03'),
          import('./part-13/ch-04'),
        ]);
      chapters = [PART13_CHAPTER1, PART13_CHAPTER2, PART13_CHAPTER3, PART13_CHAPTER4];
      break;
    }
    case 'part-14': {
      const [{ PART14_CHAPTER1 }, { PART14_CHAPTER2 }, { PART14_CHAPTER3 }, { PART14_CHAPTER4 }] =
        await Promise.all([
          import('./part-14/ch-01'),
          import('./part-14/ch-02'),
          import('./part-14/ch-03'),
          import('./part-14/ch-04'),
        ]);
      chapters = [PART14_CHAPTER1, PART14_CHAPTER2, PART14_CHAPTER3, PART14_CHAPTER4];
      break;
    }
    case 'part-15': {
      const [{ PART15_CHAPTER1 }, { PART15_CHAPTER2 }, { PART15_CHAPTER3 }, { PART15_CHAPTER4 }] =
        await Promise.all([
          import('./part-15/ch-01'),
          import('./part-15/ch-02'),
          import('./part-15/ch-03'),
          import('./part-15/ch-04'),
        ]);
      chapters = [PART15_CHAPTER1, PART15_CHAPTER2, PART15_CHAPTER3, PART15_CHAPTER4];
      break;
    }
    case 'part-16': {
      const [{ PART16_CHAPTER1 }, { PART16_CHAPTER2 }, { PART16_CHAPTER3 }, { PART16_CHAPTER4 }] =
        await Promise.all([
          import('./part-16/ch-01'),
          import('./part-16/ch-02'),
          import('./part-16/ch-03'),
          import('./part-16/ch-04'),
        ]);
      chapters = [PART16_CHAPTER1, PART16_CHAPTER2, PART16_CHAPTER3, PART16_CHAPTER4];
      break;
    }
    default:
      chapters = [];
  }

  chaptersCache.set(partId, chapters);
  return chapters;
}

export async function loadPartReview(partId: string): Promise<PartReviewData | null> {
  const cached = reviewCache.get(partId);
  if (cached) return cached;

  const meta = PARTS_META.find((p) => p.id === partId);
  const partLabel = meta?.hebrewNumber ?? 'חלק ז׳';
  const partSubtitle = meta?.reviewSubtitle ?? meta?.subtitle ?? '';

  let data: PartReviewData | null = null;

  switch (partId) {
    case 'part-1': {
      const m = await import('./part-01/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART1_HISTAKLUT_PILLARS, questions: m.PART1_QUIZ_QUESTIONS };
      break;
    }
    case 'part-2': {
      const m = await import('./part-02/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART2_HISTAKLUT_PILLARS, questions: m.PART2_QUIZ_QUESTIONS };
      break;
    }
    case 'part-3': {
      const m = await import('./part-03/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART3_HISTAKLUT_PILLARS, questions: m.PART3_QUIZ_QUESTIONS };
      break;
    }
    case 'part-4': {
      const m = await import('./part-04/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART4_HISTAKLUT_PILLARS, questions: m.PART4_QUIZ_QUESTIONS };
      break;
    }
    case 'part-5': {
      const m = await import('./part-05/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART5_HISTAKLUT_PILLARS, questions: m.PART5_QUIZ_QUESTIONS };
      break;
    }
    case 'part-6': {
      const m = await import('./part-06/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART6_HISTAKLUT_PILLARS, questions: m.PART6_QUIZ_QUESTIONS };
      break;
    }
    case 'part-7': {
      const m = await import('./part-07/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART7_HISTAKLUT_PILLARS, questions: m.PART7_QUIZ_QUESTIONS };
      break;
    }
    case 'part-8': {
      const m = await import('./part-08/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART8_HISTAKLUT_PILLARS, questions: m.PART8_QUIZ_QUESTIONS };
      break;
    }
    case 'part-9': {
      const m = await import('./part-09/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART9_HISTAKLUT_PILLARS, questions: m.PART9_QUIZ_QUESTIONS };
      break;
    }
    case 'part-10': {
      const m = await import('./part-10/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART10_HISTAKLUT_PILLARS, questions: m.PART10_QUIZ_QUESTIONS };
      break;
    }
    case 'part-11': {
      const m = await import('./part-11/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART11_HISTAKLUT_PILLARS, questions: m.PART11_QUIZ_QUESTIONS };
      break;
    }
    case 'part-12': {
      const m = await import('./part-12/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART12_HISTAKLUT_PILLARS, questions: m.PART12_QUIZ_QUESTIONS };
      break;
    }
    case 'part-13': {
      const m = await import('./part-13/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART13_HISTAKLUT_PILLARS, questions: m.PART13_QUIZ_QUESTIONS };
      break;
    }
    case 'part-14': {
      const m = await import('./part-14/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART14_HISTAKLUT_PILLARS, questions: m.PART14_QUIZ_QUESTIONS };
      break;
    }
    case 'part-15': {
      const m = await import('./part-15/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART15_HISTAKLUT_PILLARS, questions: m.PART15_QUIZ_QUESTIONS };
      break;
    }
    case 'part-16': {
      const m = await import('./part-16/summaryAndQuiz');
      data = { partLabel, partSubtitle, pillars: m.PART16_HISTAKLUT_PILLARS, questions: m.PART16_QUIZ_QUESTIONS };
      break;
    }
    default:
      data = null;
  }

  if (data) {
    reviewCache.set(partId, data);
  }
  return data;
}
