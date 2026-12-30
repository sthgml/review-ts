import { type DocumentData } from 'firebase/firestore';

const HOUR = 60 * 60 * 1000;

// 기간 필터(filterData)와 같은 기준: 24시간, 일주일(168시간), 한 달(672시간)
const reviewStages = [
  { label: '한 달이 지났어요', after: 672 * HOUR },
  { label: '일주일이 지났어요', after: 168 * HOUR },
  { label: '하루가 지났어요', after: 24 * HOUR },
];

// 가장 최근에 지난 복습 시점 이후로 아직 복습하지 않았다면 그 시점의 문구를, 아니면 null을 돌려준다
export const getDueLabel = (data: DocumentData, now: number): string | null => {
  const createdAt = data.createdTime.toMillis();
  const reviewedAt = data.lastUpdatedTime?.toMillis() ?? createdAt;
  const stage = reviewStages.find(({ after }) => now >= createdAt + after);

  if (!stage || reviewedAt >= createdAt + stage.after) return null;
  return stage.label;
};

export const splitByDue = (documents: DocumentData[], now: number) => {
  const due: { data: DocumentData; label: string }[] = [];
  const rest: DocumentData[] = [];

  documents.forEach((data) => {
    const label = getDueLabel(data, now);
    if (label) due.push({ data, label });
    else rest.push(data);
  });

  return { due, rest };
};
