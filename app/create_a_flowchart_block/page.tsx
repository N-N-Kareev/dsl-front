'use client';

import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import clsx from 'clsx';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { WidgetView } from '@/src/components/WidgetConfigurationComponents/WidgetView';
import { CreateFlowchartBlockView } from '@/src/components/CreateFlowchartBlock/CreateFlowchartBlockView';

const CreateFlowchartBlock = () => {
  const { isFullscreenMode } = useAppSelector((state) => state.common);

  const [widgetTemplateId, setWidgetTemplateId] = useState<string>('');
  const [departmentId, setDepartmentId] = useState<string>('');
  const [name, setName] = useState<string>('');

  const searchParams = useSearchParams();

  useEffect(() => {
    const widgetId = searchParams.get('widgetTemplateId');
    const depId = searchParams.get('departmentId');
    if (widgetId) {
      setWidgetTemplateId(widgetId);
    }
    if (depId) {
      setDepartmentId(depId);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId && widgetTemplateId) {
      store.dispatch(createWidgetTemplateDraft(departmentId, widgetTemplateId));
    }
  }, [departmentId, widgetTemplateId]);

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );

  useEffect(() => {
    if (widgetTemplateDraft.name) {
      setName(widgetTemplateDraft.name);
    }
  }, [widgetTemplateDraft]);

  return (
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
          />
        </div>
      </div>
    </div>
  );
};

export default CreateFlowchartBlock;
