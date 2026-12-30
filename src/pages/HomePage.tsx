import styled from 'styled-components';
import { useState } from 'react';
import { type DocumentData } from 'firebase/firestore';
import DiaryList from '../components/diary-list/DiaryList';
import DueList from '../components/diary-list/DueList';
import BtnNew from '../components/today-modal/BtnNew';
import TodayModal from '../components/today-modal/TodayModal';
import FilterList from '../components/filter-list/FilterList';
import { FilterData, filterData } from '../components/filter-list/filterData';
import useCollection from '../hooks/useCollection';
import useStateContexts from '../hooks/useStateContexts';
import GraphList from '../components/my-statistics/GraphList';
import useAuthContext from '../hooks/useAuthContext';
import { splitByDue } from '../utils/dueReview';

const Container = styled.main`
  div.diary-panel {
    display: flex;
    justify-content: center;

    width: 100%;
    max-width: 100%;
    height: 100%;

    margin: 0 auto;

    .diary-list-container {

    }
  }

  @media (max-width:748px) {
    & div.diary-panel {
      display: flex;
      flex-direction: column;
      align-items: center;

      width: 100vw;
      margin-top: 12px;
      margin-bottom: 12px;
      padding: 0px;
    }

    article.note-article {
      width: 100%;
    }

    div.statistics-panel {
      width: 100vw;
      padding: 24px;

      .calendar.calendar {
        width: 100%;
      } 
    }
  } 

  button#testtest {
    position: fixed;
    top: 120px;
    left: 0;

    width: 100px;
    height: 100px;
    background-color: red;
  }
`;

export default function HomePage() {
  const { user } = useAuthContext();
  const { documents } = useCollection('diary', ['doc.uid', '==', user?.uid ?? '']);

  const { isModalOpen } = useStateContexts();
  const [diaryData, setDiaryData] = useState<DocumentData[] | null>(documents);
  const [selected, setSelected] = useState<FilterData>(filterData[0]);

  const isAllSelected = selected.label === '모든 기록';
  const { due, rest } = splitByDue(documents ?? [], Date.now());
  const hasDocuments = !!documents?.length;
  // 첫 화면에서는 복습할 기록을 위에 따로 보여주므로, 아래 목록에서는 뺀다
  const listData = isAllSelected ? rest : diaryData ?? [];
  const isEveryRecordDue = isAllSelected && hasDocuments && !rest.length;

  return (
    <Container>
      <div className="diary-panel">
        <FilterList
          setDiaryData={setDiaryData}
          setSelected={setSelected}
          selected={selected}
        />
        <div className="diary-list-container">
          {isAllSelected && hasDocuments && <DueList due={due} />}
          {isAllSelected && <GraphList data={documents} />}
          {!isEveryRecordDue && <DiaryList selected={selected} diaryData={listData} />}
        </div>
      </div>
      <BtnNew />
      {isModalOpen && <TodayModal />}
    </Container>
  );
}
