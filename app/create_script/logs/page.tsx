'use client';

import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import InstanceSettings from '@/src/components/AllTables/InstanceSettings/InstanceSettings';
import { Loading } from '@/src/components/Loading/Loading';
import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { useWebSocket } from '@/src/hooks/useWebSockets';
import { fetchApiKey } from '@/src/requests/getApiKey';
import { getScriptLogs } from '@/src/store/actions/getScriptLogs';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { getScripts } from '@/src/store/actions/getScripts';
import { Instance } from '@/src/store/counter/instancesSlise';
import { LogsData } from '@/src/store/counter/scriptLogsSlice';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
import { ScriptsData } from '@/src/store/counter/scriptsSlice';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { Box } from '@mui/system';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ||
  'wss://app.wizquant.com/lowcode/dashboard-service/ws';

const ScriptLogs = () => {
  const router = useRouter();
  const scriptLogs: LogsData = useSelector((state: State) => state.scriptLogs);
  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);
  const scripts: ScriptsData = useSelector((state: State) => state.scripts);
  const searchParams = useSearchParams();
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [scriptId, setScriptId] = useState<string>('');
  const [departmentId, setDepartmentId] = useState<string>('');
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [instances, setInstances] = useState<Instance[] | null>(null);
  const [selectedInstance, setSelectedInstance] = useState<string>('');

  // Fetch scripts only if scriptId and departmentId change, or scripts.content is empty
  useEffect(() => {
    const fetchScripts = () => {
      store.dispatch(getScripts(1, departmentId, scriptData.groupId));
    };

    if (scriptData.groupId && departmentId && !scripts.content) {
      fetchScripts();
    }
  }, [departmentId, scriptData.groupId, scripts.content]);

  useEffect(() => {
    if (scripts.content && scriptId) {
      const currentScript = scripts.content.find(
        (script: any) => script.id === scriptId
      );
      if (currentScript) {
        setInstances(currentScript.instances || []);
      }
    }
  }, [scripts.content, scriptId]);

  useEffect(() => {
    const department = searchParams.get('departmentId');
    const scriptId = searchParams.get('scriptId');
    if (department && scriptId) {
      setDepartmentId(department);
      setScriptId(scriptId);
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

  useWebSocket(scriptId, selectedInstance, apiKey);

  if (!scriptLogs || !scriptData) {
    return <Loading />;
  }

  return (
    <>
      <Box
        sx={{
          paddingLeft: '30px',
          paddingRight: '30px',
          // height: '100vh',
          overflowY: 'auto'
        }}
      >
        <ScriptLogsSubHeader
          scriptId={scriptId}
          departmentId={departmentId}
          pageName='Script'
          scriptData={scriptData}
          instances={instances}
          setSelectedInstance={setSelectedInstance}
          apiKey={apiKey}
          showActionButton={true}
          onEdit={() => {
            router.push(
              sanitizePath(
                `/edit_script?scriptId=${scriptId}&departmentId=${departmentId}`
              )
            );
          }}
        />
        <InstanceSettings
          selectedInstance={selectedInstance}
          instance={
            instances
              ? instances.find((inst) => inst.id === selectedInstance) || null
              : null
          }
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
