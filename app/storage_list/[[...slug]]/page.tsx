'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { MutableRefObject, useEffect, useRef, useState } from 'react';

function useListener<T extends keyof WindowEventMap>(
  event: T,
  callback: (e: WindowEventMap[T]) => void
) {
  const callbackRef = useRef<typeof callback>(() => callback);

  callbackRef.current = callback;

  useEffect(() => {
    window.addEventListener(event, callbackRef.current);

    return () => window.removeEventListener(event, callbackRef.current);
  }, []);
}

export default function StorageList(): JSX.Element {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [departmentId, setDepartmentId] = useState<string>(
    searchParams.get('departmentId') || ''
  );
  const iframeRef = useRef<HTMLIFrameElement>(
    null
  ) as MutableRefObject<HTMLIFrameElement | null>;

  const searchParamsRef = useRef(searchParams);
  searchParamsRef.current = searchParams;

  const setVariablesFromMessage = (e: MessageEvent) => {
    if (e.data === 'tokens_request' && iframeRef.current) {
      const token = sessionStorage.getItem('accessToken');
      iframeRef.current!.contentWindow!.postMessage(
        {
          authToken: `Bearer ${token}`,
          departmentId: departmentId
        },
        {
          targetOrigin: '*'
        }
      );
    }

    if (e.data?.init_path) {
      notifyPathChanged();
    }

    if (e.data?.back_path) {
      window.history.back();
    }

    if (e.data?.push_path) {
      const pushPath = e.data?.push_path;
      console.log(pushPath);
      window.history.pushState(
        null,
        '',
        `${pushPath}?${searchParamsRef.current}`
      );
    }

    if (e.data?.replace_path) {
      const replacePath = e.data?.replace_path;
      window.history.replaceState(
        null,
        '',
        `${replacePath}?${searchParamsRef.current}`
      );
    }
  };

  useEffect(() => {
    const newDepartmentId = searchParams.get('departmentId');
    if (newDepartmentId) {
      setDepartmentId(newDepartmentId);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId.length) {
      const token = sessionStorage.getItem('accessToken');

      iframeRef.current!.contentWindow!.postMessage(
        {
          authToken: `Bearer ${token}`,
          departmentId: departmentId
        },
        {
          targetOrigin: '*'
        }
      );
    }
  }, [departmentId]);

  useListener('message', setVariablesFromMessage);

  const notifyPathChanged = () => {
    iframeRef.current?.contentWindow?.postMessage(
      { current_path: pathname },
      { targetOrigin: '*' }
    );
  };

  useEffect(() => {
    notifyPathChanged();
  }, [pathname]);

  return (
    <iframe
      src='https://app.wizquant.com/storage'
      // src='http://localhost:3000/storage'
      allow='*'
      height='100%'
      width='100%'
      ref={(r) => {
        iframeRef.current = r;
      }}
      sandbox='allow-same-origin allow-scripts allow-popups allow-forms allow-top-navigation'
    >
      <span>not iframe</span>
    </iframe>
  );
}
