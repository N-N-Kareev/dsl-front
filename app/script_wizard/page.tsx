'use client';

import React from 'react';
import { State } from '@/src/store/initialState';
import { useSelector } from 'react-redux';
import { ScriptWizardSubHeader } from '@/src/components/AllSubHeaders/ScriptWizardSubHeader/ScriptWizardSubHeader';

export default function ScriptWizardPage() {
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  return (
    <div>
      <ScriptWizardSubHeader
        name={scriptDraft.name || ''}
        create={false}
        scriptDraftId={scriptDraft.draftId}
      />
      <div>{/* Content goes here */}dcdc</div>
    </div>
  );
}
