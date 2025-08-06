'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import ScriptWizardView from '@/src/components/ScriptWizard/ScriptWizardView';
import { getScriptBlockDraftAction } from '@/src/store/actions/ScriptBlockDraft/getScriptBlockDraftAction';
import { getScriptDraftById } from '@/src/store/actions/getScriptDraftById';
import { scriptDraftCreate } from '@/src/store/counter/scriptDraft';

export default function ScriptWizardPage() {
  const searchParams = useSearchParams();
  const scriptDraftId = searchParams.get('scriptDraftId');
  const blockDraftId = searchParams.get('blockDraftId');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    const loadData = async () => {
      if (hasFetchedRef.current) return;
      hasFetchedRef.current = true;

      if (!scriptDraftId || !blockDraftId) {
        setError('Отсутствуют scriptDraftId или blockDraftId');
        setLoading(false);
        return;
      }

      try {
        const scriptDraft = await getScriptDraftById(scriptDraftId);
        if (scriptDraft) {
          store.dispatch(scriptDraftCreate(scriptDraft));
        }

        await store.dispatch<any>(getScriptBlockDraftAction(blockDraftId));
      } catch (err) {
        console.error(err);
        setError(`Не удалось загрузить данные скрипта`);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [scriptDraftId, blockDraftId]);

  if (loading) return <div className='p-4 text-white'>Загрузка...</div>;
  if (error) return <div className='p-4 text-red-400'>Ошибка: {error}</div>;

  return <ScriptWizardView />;
}
