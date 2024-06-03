import {createContext, useContext} from "react";
import {AnimationControls} from "framer-motion";

interface DashboardAnimationContextProps {
  controls: AnimationControls
}

const DashboardAnimationContext = createContext<DashboardAnimationContextProps | null>(null);

const DashboardAnimationDataProvider = DashboardAnimationContext.Provider

const useDashboardAnimationContext = () => {
  const data = useContext(DashboardAnimationContext)

  if (!data) {
    throw new Error(`Невозможно использовать useDashboardAnimationContext вне ReportAllProvider`)
  }

  return data;
}

export {DashboardAnimationDataProvider, useDashboardAnimationContext}
