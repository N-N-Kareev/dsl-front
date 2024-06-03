import React from 'react';
import {CrossIcon} from '@/assets/icons';
import {useAppDispatch} from "@/src/hooks/typedAsyncThunk";
import {appActions} from "@/src/store/slices/app.slice";
import {Button} from '../../UI/Button/Button';

interface RemoveModalProps {
  onSuccess: () => Promise<void>;
}

export const RemoveModal: React.FC<RemoveModalProps> = ({ onSuccess}) => {
  const dispatch = useAppDispatch();

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const onSubmit = async (event: React.SyntheticEvent) => {
    try {

      event.preventDefault()

      await onSuccess()

      close()


    } catch (error) {
    }
  };

  return (
    <form className="w-full " onSubmit={onSubmit}>
      <div
        className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
        <div className="flex justify-between items-center mb-6">
          <div className="font-medium">Remove</div>
          <div>
            <Button onClick={close} size="sm" icon={CrossIcon}/>
          </div>
        </div>
        <div className="font-medium mt-2 mb-8">Do you want really to delete it?</div>
        <div className="flex justify-end gap-3">
          <div>
            <Button onClick={close} color="secondary">
              Cancel
            </Button>
          </div>
          <div>
            <Button type="submit">Ok</Button>
          </div>
        </div>
      </div>
    </form>
  );
};
