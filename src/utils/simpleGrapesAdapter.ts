// utils/simpleGrapesAdapter.ts
export const createSimpleGrapesConfig = (tabElement: any) => {
  // Проверяем валидность координат
  const x = typeof tabElement.x === "number" ? tabElement.x : 0;
  const y = typeof tabElement.y === "number" ? tabElement.y : 0;
  const width = typeof tabElement.width === "number" ? tabElement.width : 6;
  const height = typeof tabElement.height === "number" ? tabElement.height : 1;

  return {
    type: "text-input", // Простой компонент для теста
    attributes: {
      class: "simple-element",
      "data-draft-id": tabElement.draftId,
      "data-type": tabElement.type,
    },
    style: {
      position: "absolute",
      left: `${x}px`,
      top: `${y}px`,
      width: `${width * 50}px`,
      height: `${height * 50}px`,
      backgroundColor: "#4e31f0",
      border: "2px dashed #fff",
      color: "white",
      padding: "10px",
      borderRadius: "4px",
    },
    content: "Test Element",
  };
};
