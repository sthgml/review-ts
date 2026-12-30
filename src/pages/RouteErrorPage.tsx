import { useEffect } from 'react';
import { useRouteError } from 'react-router-dom';
import CrashFallback from '../components/common/crash-fallback/CrashFallback';
import reportError from '../sentry';

// react-router가 화면 오류를 먼저 잡기 때문에 여기서 직접 Sentry로 보냅니다.
export default function RouteErrorPage() {
  const error = useRouteError();

  useEffect(() => {
    reportError(error, 'render-route');
  }, [error]);

  return <CrashFallback />;
}
