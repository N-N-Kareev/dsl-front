import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RooteState, AppDispatch } from '../store/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RooteState> = useSelector;
