export interface FilterProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  sliderColor: string;
  setSliderColor: React.Dispatch<React.SetStateAction<string>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  showAll: boolean;
  setShowAll: React.Dispatch<React.SetStateAction<boolean>>;
  multipleChoice: boolean;
  setMultipleChoice: React.Dispatch<React.SetStateAction<boolean>>;
  searchByClickOnButton: boolean;
  setSearchByClickOnButton: React.Dispatch<React.SetStateAction<boolean>>;
  activeType: string;
  openModal: boolean;
  handleCloseModal: () => void;
  clickBlockColor: string;
  setClickBlockColor: React.Dispatch<React.SetStateAction<string>>;
  checkboxColor: string;
  setCheckboxColor: React.Dispatch<React.SetStateAction<string>>;
  icon: string;
  setIcon: React.Dispatch<React.SetStateAction<string>>;
  activeSelect: string;
  setActiveSelect: React.Dispatch<React.SetStateAction<string>>;
}

export interface SliderProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  sliderColor: string;
  setSliderColor: React.Dispatch<React.SetStateAction<string>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ButtonsProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  clickBlockColor: string;
  setClickBlockColor: React.Dispatch<React.SetStateAction<string>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  showAll: boolean;
  setShowAll: React.Dispatch<React.SetStateAction<boolean>>;
  multipleChoice: boolean;
  setMultipleChoice: React.Dispatch<React.SetStateAction<boolean>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
}

export interface CheckboxProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  checkboxColor: string;
  setCheckboxColor: React.Dispatch<React.SetStateAction<string>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
}

export interface DateProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  icon: string;
  setIcon: React.Dispatch<React.SetStateAction<string>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  searchByClickOnButton: boolean;
  setSearchByClickOnButton: React.Dispatch<React.SetStateAction<boolean>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
}

export interface SelectProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  activeSelect: string;
  setActiveSelect: React.Dispatch<React.SetStateAction<string>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  multipleChoice: boolean;
  setMultipleChoice: React.Dispatch<React.SetStateAction<boolean>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
}

export interface SearchProps {
  headerColor: string;
  setHeaderColor: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;
  icon: string;
  setIcon: React.Dispatch<React.SetStateAction<string>>;
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  searchByClickOnButton: boolean;
  setSearchByClickOnButton: React.Dispatch<React.SetStateAction<boolean>>;
  fontStyle: string;
  setFontStyle: React.Dispatch<React.SetStateAction<string>>;
  fontItalic: boolean;
  setFontItalic: React.Dispatch<React.SetStateAction<boolean>>;
  fontUnderline: boolean;
  setFontUnderline: React.Dispatch<React.SetStateAction<boolean>>;
  fontColor: string;
  setFontColor: React.Dispatch<React.SetStateAction<string>>;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
}
