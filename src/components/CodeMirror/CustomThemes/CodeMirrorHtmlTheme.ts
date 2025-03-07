import { tags as t } from "@lezer/highlight";
import createTheme from "./CreateTheme";

export const htmlCodeTheme = createTheme({
  variant: "dark",
  settings: {
    background: "transparent",
    foreground: "white",
    caret: "#5d00ff",
    selection: "#036dd626",
    lineHighlight: "#8a91991a",
    gutterBackground: "transparent",
    gutterForeground: "#FFFFFF26",
  },
  styles: [
    {
      tag: t.tagName, // Стиль для тега (например, <div>, <p>)
      color: "#FF6A3E",
    },
    {
      tag: t.attributeName, // Стиль для имени атрибута (например, class, id)
      color: "#FABF52",
    },
    {
      tag: t.string, // Стиль для строк (например, в атрибутах или контенте)
      color: "#80A0FF",
    },
    {
      tag: t.number, // Стиль для числовых значений
      color: "#FABF52",
    },
    {
      tag: t.operator, // Стиль для оператора (например, =, >, <, &&)
      color: "#FFFFFF",
    },
    {
      tag: t.punctuation, // Стиль для знаков препинания (например, запятые, точки)
      color: "#FFFFFF",
    },
    {
      tag: t.keyword, // Стиль для ключевых слов (например, for, if, else)
      color: "#4170FF",
    },
    {
      tag: t.attributeValue, // Стиль для значений атрибутов (например, "value" в <input value="example">)
      color: "#B0FFF0",
    },
    {
      tag: t.self, // Стиль для элементов без контента (например, <img />)
      color: "#FFF",
    },
    {
      tag: t.definitionKeyword, // Стиль для ключевых слов в определениях (например, class, interface)
      color: "#4170FF",
    },
    {
      tag: t.className, // Стиль для имен классов (например, .className)
      color: "#70E080",
    },
  ],
});
