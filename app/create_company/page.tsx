'use client';

import { CreateCompanyModal } from '@/src/components/AllModals/CreateCompanyModal/CreateCompanyModal';
import { WrapperBox } from '@/src/styles/muiStyledGlobal';

export default function CreateCompany(): JSX.Element {
  return (
    <WrapperBox>
      <CreateCompanyModal
        openModal={true}
        singlePage
      />
    </WrapperBox>
  );
}
