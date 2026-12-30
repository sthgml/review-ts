import styled from 'styled-components';

// Layout이나 ThemeProvider가 실패해도 보여야 하므로 theme을 쓰지 않습니다.
const Main = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  min-height: 100vh;
  padding: 24px;
  box-sizing: border-box;
  text-align: center;
`;

export default function CrashFallback() {
  return (
    <Main role="alert">
      <p>문제가 생겨 화면을 보여드리지 못했어요.</p>
      <button type="button" onClick={() => { window.location.assign('/'); }}>
        홈으로 다시 열기
      </button>
    </Main>
  );
}
