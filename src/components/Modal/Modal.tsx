import React from 'react';
import { useDispatch } from 'react-redux';
import {appActions} from "@/src/store/slices/app.slice";

interface ModalProps {
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ children }) => {
  const dispatch = useDispatch();

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  return (
    <div className="fixed left-0 top-0 z-50 w-screen h-screen flex justify-center items-center justify-centerbg-black bg-opacity-50">
      {children}
      <div
        className="absolute left-0 top-0 w-screen h-screen bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={close}
      ></div>
    </div>
  );
};
