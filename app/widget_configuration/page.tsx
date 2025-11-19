'use client';

import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import clsx from 'clsx';
import { WidgetView } from '@/src/components/WidgetConfigurationComponents/WidgetView';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const WidgetConfiguration = () => {
  const searchParams = useSearchParams();
  const widgetTemplateId = searchParams.get('widgetTemplateId');
  const departmentId = searchParams.get('departmentId');
  const widgetTemplateMappingId = searchParams.get('widgetTemplateMappingId');

  const [widgetTemplateMappingDraftId, setWidgetTemplateMappingDraftId] =
    useState<string | undefined>();

  console.log('widgetTemplateMappingId', widgetTemplateMappingId);

  const [name, setName] = useState<string>('');

  useEffect(() => {
    if (departmentId && widgetTemplateId) {
      store.dispatch(createWidgetTemplateDraft(departmentId, widgetTemplateId));
    }
  }, [departmentId, widgetTemplateId]);

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );

  console.log('widgetTemplateDraft', widgetTemplateDraft);

  useEffect(() => {
    if (widgetTemplateDraft.name && !widgetTemplateMappingId) {
      setName(widgetTemplateDraft.name);
    } else {
      const mapping = widgetTemplateDraft?.mappings?.find(
        (mapping) => mapping.sourceId === widgetTemplateMappingId
      );
      console.log('mapping', mapping);

      if (mapping) {
        setName(mapping?.name);
        setWidgetTemplateMappingDraftId(mapping.draftId);
      }
    }
  }, [widgetTemplateDraft]);

  return (
    <DndProvider backend={HTML5Backend}>
      <div
        className={clsx(
          'w-full flex h-screen bg-custom-linear-gradient overflow-hidden'
        )}
      >
        <div
          className={classNames(
            { 'pb-8': false },
            'flex flex-col flex-grow w-full'
          )}
        >
          <div className='flex-grow'>
            <WidgetView
              name={name}
              widgetTemplateDraft={widgetTemplateDraft}
              widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
            />
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

export default WidgetConfiguration;
