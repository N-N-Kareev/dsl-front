export interface Props {
  jsContent: string;
  cssContent: string;
  htmlContent: string;
  setJsContent: React.Dispatch<React.SetStateAction<string>>;
  setCssContent: React.Dispatch<React.SetStateAction<string>>;
  setHtmlContent: React.Dispatch<React.SetStateAction<string>>;
}
