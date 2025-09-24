'use client';

import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import clsx from 'clsx';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { CreateFlowchartBlockView } from '@/src/components/CreateFlowchartBlock/CreateFlowchartBlockView';
import { createBlockDraftAction } from '@/src/store/actions/ScriptBlockDraft/createBlockDraftAction';
import { getScriptDraftById } from '@/src/store/actions/getScriptDraftById';
import { getScriptBlockDraftAction } from '@/src/store/actions/ScriptBlockDraft/getScriptBlockDraftAction';

const CreateFlowchartBlock = () => {
  const { isFullscreenMode } = useAppSelector((state) => state.common);

  const [scriptDraftId, setScripDraftId] = useState<string>('');
  const [scriptBlockDraftId, setScripBlockDraftId] = useState<string>('');
  const [name, setName] = useState<string>('');
  const searchParams = useSearchParams();
  const blockId = searchParams.get('scriptBlockDraftId');
  const scriptId = searchParams.get('scriptDraftId');

  useEffect(() => {
    if (scriptId) {
      setScripDraftId(scriptId);
    }

    if (blockId) {
      setScripBlockDraftId(blockId);
    }
  }, [searchParams]);

  useEffect(() => {
    if (scriptId && !name) {
      console.log(
        'Имя не найдено!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!будет загружено'
      );
      setName('Загрузка...');

      store.dispatch(getScriptBlockDraftAction(scriptBlockDraftId));
    }
  }, []);

  useEffect(() => {
    if (scriptDraftId) {
      const fetchScriptDraft = async () => {
        const draft = await getScriptDraftById(scriptDraftId);
        if (draft) {
          setName(draft.name);
        }
      };

      fetchScriptDraft();
    }
  }, [scriptDraftId]);

  useEffect(() => {
    if (scriptDraftId && scriptBlockDraftId) {
      store.dispatch(getScriptBlockDraftAction(scriptBlockDraftId));
    } else if (scriptDraftId && !scriptBlockDraftId) {
      store.dispatch(createBlockDraftAction(scriptDraftId, 'INPUT'));
    }
  }, [scriptDraftId, scriptBlockDraftId]);

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft
  );

  console.log('scriptBlockDraft', scriptBlockDraft);

  return (
    scriptBlockDraft && (
      <div
        className={clsx(
          'w-full flex h-screen bg-custom-linear-gradient overflow-hidden',
          isFullscreenMode && 'absolute left-0 top-0',
          isFullscreenMode &&
            'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
        )}
        style={{}}
      >
        <div
          className={classNames(
            { 'pb-8': false },
            'flex flex-col flex-grow w-full'
          )}
        >
          <div className='flex-grow'>
            <CreateFlowchartBlockView
              create
              name={name}
              scriptDraftId={scriptDraftId}
              scriptBlockDraft={scriptBlockDraft}
            />
          </div>
        </div>
      </div>
    )
  );
};

export default CreateFlowchartBlock;
