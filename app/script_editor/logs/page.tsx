'use client';

import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Loading } from '@/src/components/Loading/Loading';
import {
  Log,
  LogsData,
  scriptLogsSet
} from '@/src/store/counter/scriptLogsSlice';
import { store } from '@/src/store/store';
import { getScriptLogs } from '@/src/store/actions/getScriptLogs';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
import { Box } from '@mui/system';
import { fetchApiKey } from '@/src/requests/getApiKey';
import { useWebSocket } from '@/src/hooks/useWebSockets';

const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ||
  'wss://app.wizquant.com/lowcode/dashboard-service/ws';

const ScriptLogs = () => {
  const scriptLogs: LogsData = useSelector((state: State) => state.scriptLogs);
  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);
  const searchParams = useSearchParams();
  const scriptId = searchParams.get('scriptId');
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [departmentId, setDepartmentId] = useState<string>('');
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (scriptId) {
      store.dispatch(getScriptOne(scriptId));
    }
  }, [scriptLogs]);

  useEffect(() => {
    if (scriptId) {
      store.dispatch(getScriptLogs(scriptId));
      store.dispatch(getScriptOne(scriptId));
      const fetchApiKeyAsync = async () => {
        const fetchedApiKey = await fetchApiKey();
        setApiKey(fetchedApiKey);
      };

      fetchApiKeyAsync();
    }
  }, [scriptId]);

  const wss = useWebSocket(scriptId, scriptData?.instanceId, apiKey);

  useEffect(() => {
    if (scriptId) {
      setTimeout(() => store.dispatch(getScriptLogs(scriptId)));
    }
  }, [wss]);

  if (!scriptLogs || !scriptData) {
    return <Loading />;
  }

  return (
    <>
      <Box sx={{ paddingLeft: '30px', paddingRight: '30px' }}>
        <ScriptLogsSubHeader
          scriptId={scriptId}
          departmentId={departmentId}
          pageName='Script'
          scriptData={scriptData}
        />
        <ScriptLogsBody
          scriptData={scriptData}
          scriptLogs={scriptLogs.content}
        />
      </Box>
    </>
  );
};

export default ScriptLogs;
