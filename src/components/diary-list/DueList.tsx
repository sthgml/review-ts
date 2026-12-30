import { useState } from 'react';
import { type DocumentData } from 'firebase/firestore';
import styled from 'styled-components';

import DiaryItem from './DiaryItem';

const PAGE_SIZE = 3;

const Container = styled.section`
  max-width: 100%;
  margin-bottom: 24px;
  padding: 32px 48px;
  box-sizing: border-box;
  background: ${({ theme }) => theme.colors.background2};
  border-radius: 16px;

  .due-title {
    margin: 12px auto 32px;
    font-weight: 700;
    line-height: 1.5em;
    text-align: center;
  }

  .due-title strong {
    color: ${({ theme }) => theme.colors.primary};
  }

  .due-list {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  .due-label {
    margin-bottom: 8px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.primary};
  }

  .btn-more {
    margin-top: 24px;
  }

  @media (max-width:500px) {
    & {
      width: 100vw;
      padding: 24px;
    }
  }
`;

type DueListProps = {
  due: { data: DocumentData; label: string }[];
}

export default function DueList({ due }: DueListProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const hiddenCount = due.length - visibleCount;

  return (
    <Container className="due-panel">
      <h2 className="due-title">
        {due.length > 0
          ? (
            <>
              오늘 복습할 기록이
              {' '}
              <strong>{`${due.length}개`}</strong>
              {' '}
              있어요
            </>
          )
          : '지금은 복습할 기록이 없어요'}
      </h2>
      <ul className="due-list">
        {due.slice(0, visibleCount).map(({ data, label }) => (
          <li key={data.id}>
            <p className="due-label">{label}</p>
            <DiaryItem data={data} />
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          className="btn-more"
          onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
        >
          {`${hiddenCount}개 더 있어요`}
        </button>
      )}
    </Container>
  );
}
