import { tags as t } from "@lezer/highlight";
import createTheme from "./CreateTheme";

export const cssCodeTheme = createTheme({
  variant: "dark",
  settings: {
    background: "transparent",
    foreground: "#75baff",
    caret: "#5d00ff",
    selection: "#036dd626",
    lineHighlight: "#8a91991a",
    gutterBackground: "transparent",
    gutterForeground: "#FFFFFF26",
  },
  styles: [
    {
      tag: t.keyword,
      color: "#FF6A3E", // Цвет для ключевых слов (например, @import, @media)
    },
    {
      tag: t.propertyName,
      color: "#FABF52", // Названия CSS-свойств
    },
    {
      tag: t.string,
      color: "#80A0FF", // Строковые значения (например, "red", "16px")
    },
    {
      tag: t.number,
      color: "#FABF52", // Числовые значения (например, 100, 1.5em)
    },
    {
      tag: t.unit,
      color: "#B0FFF0", // Единицы измерения (px, em, rem, %)
    },
    {
      tag: t.className,
      color: "#70E080", // Классы CSS (например, .container)
    },
    {
      tag: t.attributeName,
      color: "#5BE1F3", // ID-селекторы (например, #main)
    },
    {
      tag: t.operator,
      color: "#FFFFFF", // Операторы (например, >, +, ~)
    },
    {
      tag: t.punctuation,
      color: "#FFFFFF", // Двоеточия, запятые, точки с запятой
    },
    {
      tag: t.comment,
      color: "#787b8099", // Комментарии CSS
    },
  ],
});
