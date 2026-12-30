import {
  captureException, init, isInitialized,
} from '@sentry/react';

const dsn = process.env.REACT_APP_SENTRY_DSN;

// DSN이 없으면(로컬 개발 등) Sentry를 켜지 않습니다.
if (dsn) {
  init({
    dsn,
    environment: process.env.NODE_ENV,
    // 이메일, IP, 요청 본문 등 사용자를 알 수 있는 정보는 보내지 않습니다.
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
    },
    // console 기록에는 사용자가 쓴 일기 내용이 들어 있어 제외합니다.
    beforeBreadcrumb: (breadcrumb) => (
      breadcrumb.category === 'console' ? null : breadcrumb
    ),
  });
}

// 코드에서 catch 해 화면에만 표시하던 오류를 Sentry에도 남깁니다.
export default function reportError(error: unknown, action: string) {
  if (isInitialized()) {
    captureException(error, { tags: { action } });
  }
}
