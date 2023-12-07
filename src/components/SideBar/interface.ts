export interface Props {
  openBar: boolean;
}

export interface PropsTwo {
  openBar: boolean;
  setOpenBar: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ItemWrapperProps {
  isPosition1: boolean;
  isPosition2: boolean;
  isLinkActive: boolean;
}

export interface SubItemWrapperProps {
  isPosition22: boolean;
  isLinkActive2: boolean;
}

export interface SubSubItemWrapperProps {
  isPosition32: boolean;
  isLinkActive3: boolean;
}
