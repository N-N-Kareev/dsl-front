'use client';

import React, { useEffect } from 'react';
import { State } from '@/src/store/initialState';
import { useSelector } from 'react-redux';
import ScriptWizardView from '@/src/components/ScriptWizard/ScriptWizardView';
import { store } from '@/src/store/store';
import { getIOScriptAction } from '@/src/store/actions/Script/getIOScriptAction';
import { useParams } from 'next/navigation';

export default function ScriptWizardPage() {
  const { scriptId } = useParams();
  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft
  );

  // useEffect(() => {
  //   if (scriptBlockDraft) {
  //     store.dispatch(getIOScriptAction(scriptId as string));
  //   }
  // }, [scriptBlockDraft]);

  return (
    <div>
      <ScriptWizardView />
    </div>
  );
}
