'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { store } from '@/src/store/store';
import { getScriptDraftById } from '@/src/store/actions/getScriptDraftById';
import { getScriptBlockDraftAction } from '@/src/store/actions/ScriptBlockDraft/getScriptBlockDraftAction';
import { createBlockDraftAction } from '@/src/store/actions/ScriptBlockDraft/createBlockDraftAction';
import { scriptDraftCreate } from '@/src/store/counter/scriptDraft';
import ScriptWizardView from '@/src/components/ScriptWizard/ScriptWizardView';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';

export default function ScriptWizardPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const scriptDraftId = searchParams.get('scriptDraftId');
  const blockMode = searchParams.get('block'); // "create" или "edit"
  const block = useSelector((state: State) => state.scriptBlockDraft);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    const loadOrCreateBlock = async () => {
      if (hasFetchedRef.current) return;
      hasFetchedRef.current = true;

      if (!scriptDraftId) {
        setError('Отсутствует scriptDraftId');
        setLoading(false);
        return;
      }

      try {
        // Получаем Script Draft
        const scriptDraft = await getScriptDraftById(scriptDraftId);
        if (!scriptDraft) {
          setError('Не удалось загрузить Script Draft');
          setLoading(false);
          return;
        }
        store.dispatch(scriptDraftCreate(scriptDraft));

        if (blockMode === 'create') {
          // Создаём новый блок типа SCRIPT_GENERATOR
          await store.dispatch<any>(
            createBlockDraftAction(scriptDraftId, 'SCRIPT_GENERATOR')
          );
        } else if (blockMode === 'edit') {
          // В режиме edit пытаемся загрузить существующий блок

          console.log('Loaded block in edit mode:', block);
          if (!block) {
            console.log('Блок не найден для редактирования', block);
            router.back(); // если блок не найден — редирект назад
            return;
          }
        } else {
          setError('Неверный параметр block. Используйте "create" или "edit".');
        }
      } catch (err) {
        console.error(err);
        setError('Не удалось загрузить или создать блок');
      } finally {
        setLoading(false);
      }
    };

    loadOrCreateBlock();
  }, [scriptDraftId, blockMode, router]);

  if (loading) return <div className='p-4 text-white'>Загрузка...</div>;
  if (error) return <div className='p-4 text-red-400'>Ошибка: {error}</div>;

  return <ScriptWizardView />;
}
