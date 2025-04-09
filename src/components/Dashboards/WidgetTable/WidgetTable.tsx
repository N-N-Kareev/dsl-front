import React, { useEffect, useState } from "react";
import { Box, Stack } from "@mui/system";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { CrossIcon } from "@/public/icons/Cross.icon";
import classNames from "classnames";
import { ShevronDownIcon } from "@/assets/icons";
import WidgetTabTable from "./WidgetTabTable";
import WidgetFilterTabTable from "./WidgetFilterTabTable/WidgetFilterTabTable";
import WidgetMappingsModal from "./WidgetMappingsModal";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { IStorageTemp } from "@/src/models/IStorage";
import { store } from "@/src/store/store";
import { createWidgetMappingActions } from "@/src/store/actions/createWidgetMappingActions";
import { getWidgetTemplateMappingsAction } from "@/src/store/actions/getWidgetTemplateMappingsAction";
import { deleteWidgetDraftMappingAction } from "@/src/store/actions/deleteWidgetMappingAction";
import StorageDataModal from "./StorageDataModal";
import MenuWidgetTable from "./MenuWidgetTable";
import { EditConfigurationComponents } from "../../AllModals/WidgetConfigurationModal/ConfigurationComponents/EditConfigurationComponents";
import { publishWidgetTemplateDraft } from "@/src/requests/Mapping/publishWidgetTemplateDraft";

const WidgetTable = ({
  openMenu,
  setOpenMenu,
  draggedItem,
  setDraggedItem,
  currentStorage,
}: {
  openMenu: boolean;
  setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
  draggedItem: any;
  setDraggedItem: React.Dispatch<any>;
  currentStorage: IStorageTemp | null;
}) => {
  const [draggingOverIndex, setDraggingOverIndex] = useState<
    string | undefined
  >(undefined);
  const [openStorageData, setOpenStorageData] = useState(false);
  const [widgetDraftId, setWidgetDraftId] = useState<string>();
  const [openEditConfigurationComponents, setOpenEditConfigurationComponents] =
    useState<boolean>(false);

  const [openModal, setOpenModal] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isWidgetMappingsOpen, setWidgetMappingsOpen] = useState(false);
  const [storageId, setStorageId] = useState<string>();
  const [databaseId, setDatabaseId] = useState<string>();
  const [tableName, setTableName] = useState<string>();
  const [columnName, setColumnName] = useState<string>();

  const { widgets, widgetTemplateMappings, widgetMappings, targetWidget } =
    useAppSelector((state) => state.dashboard);

  const [isOpenAxis, setIsOpenAxis] = useState<string[]>([]);
  const [isOpenWidgetTemplateMapping, setIsOpenWidgetTemplateMapping] =
    useState<string[]>([]);
  const [isOpenStylisation, setIsOpenStylisation] = useState<
    string | undefined
  >();
  const [isOpenFilter, setIsOpenFilter] = useState<string | undefined>();
  const [widgetTemplateDraftId, setWidgetTemplateDraftId] = useState("");

  useEffect(() => {
    if (targetWidget) {
      setIsOpenAxis([targetWidget.id]);
    }
    if (widgetTemplateMappings) {
      setIsOpenWidgetTemplateMapping(
        widgetTemplateMappings.map((i) => i.draftId),
      );
    }
  }, [targetWidget, widgetTemplateMappings]);

  useEffect(() => {
    if (targetWidget) {
      store.dispatch(
        getWidgetTemplateMappingsAction(
          targetWidget.widgetTemplateId,
          setWidgetTemplateDraftId,
        ),
      );
    }
  }, [targetWidget]);

  const handleDragOver = (
    index: string | undefined,
    event: React.DragEvent<HTMLDivElement>,
  ) => {
    event.preventDefault();
    setDraggingOverIndex(index);
  };

  const handleDrop = async (
    index: string | undefined,
    event: React.DragEvent<HTMLDivElement>,
    widgetTemplateId: string,
    widgetTemplateMappingId: string,
  ) => {
    event.preventDefault();
    setDraggingOverIndex(undefined);

    if (currentStorage && index) {
      store.dispatch(
        createWidgetMappingActions(
          widgetTemplateMappingId,
          draggedItem.index,
          currentStorage?.id,
          "default",
          draggedItem.name,
          index,
        ),
      );
    }
  };

  const handleDragLeave = () => {
    setDraggingOverIndex(undefined);
  };

  // Фильтруем widgets, чтобы отображать только targetWidget
  const filteredWidgets = targetWidget ? [targetWidget] : [];

  // Логирование размеров контейнера
  useEffect(() => {
    const container = document.querySelector(".widget-table-container");
    if (container) {
      const rect = container.getBoundingClientRect();
      console.log("WidgetTable container dimensions:", {
        width: rect.width,
        height: rect.height,
        left: rect.left,
        top: rect.top,
      });
    }
  }, [filteredWidgets, isOpenAxis, isOpenWidgetTemplateMapping]);

  return (
    <Box
      className="widget-table-container"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        maxWidth: "xl",
        width: "100%",
        minWidth: "600px", // Устанавливаем минимальную ширину
        overflowX: "auto", // Добавляем горизонтальный скроллинг
        position: "relative",
      }}
    >
      {filteredWidgets.map((axis, index) => (
        <Box
          key={index}
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start", // Выравнивание влево
          }}
        >
          <Box
            sx={{
              width: "100%",
              minWidth: "600px", // Устанавливаем минимальную ширину для внутреннего контейнера
            }}
          >
            <Box
              sx={{
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                backgroundColor: "rgba(61, 58, 184, 1)",
                paddingLeft: "19px",
                paddingRight: "11px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                  {axis.name}
                </TypographyMontserrat600>
              </Box>

              <button
                onClick={() => {
                  if (isOpenAxis.find((i) => i === axis.id)) {
                    setIsOpenAxis((prev) => [
                      ...prev.filter((i) => i !== axis.id),
                    ]);
                  } else {
                    setIsOpenAxis((prev) => [...prev, axis.id]);
                  }
                }}
                className={classNames({
                  "-rotate-90": isOpenAxis.find((i) => i !== axis.id),
                })}
              >
                <ShevronDownIcon width={24} height={24} color="white" />
              </button>
            </Box>
            {isOpenAxis.find((i) => i === axis.id) &&
              widgetTemplateMappings && (
                <Box>
                  {widgetTemplateMappings.map((widgetTemplateMapping, i) => {
                    const filterWidgetMappings = widgetMappings?.mappings.find(
                      (mapping) =>
                        mapping.widgetTemplateMappingId ===
                        widgetTemplateMapping.sourceId,
                    );

                    return (
                      <Box key={i}>
                        {!filterWidgetMappings &&
                          widgetTemplateMapping.required && (
                            <Stack
                              sx={{
                                maxWidth: "300px",
                                padding: "5px 18px",
                                border: "1px solid rgba(250, 29, 69, 1)",
                                borderRadius: "6px",
                              }}
                            >
                              <TypographyMontserrat500
                                fontSize="16px"
                                sx={{
                                  color: "rgba(250, 29, 69, 1)",
                                }}
                              >
                                Link required component
                              </TypographyMontserrat500>
                            </Stack>
                          )}
                        {widgetMappings && filterWidgetMappings && (
                          <Stack
                            direction="row"
                            alignItems="center"
                            padding="16px"
                          >
                            <Stack
                              sx={{
                                maxWidth: "300px",
                                padding: "5px 18px",
                                border: "1px solid white",
                                borderRadius: "6px",
                              }}
                            >
                              <TypographyMontserrat500
                                fontSize="16px"
                                sx={{
                                  color: "white",
                                }}
                              >
                                Linked
                              </TypographyMontserrat500>
                            </Stack>
                          </Stack>
                        )}
                        <Box
                          sx={{
                            width: "100%",
                            border:
                              draggingOverIndex ===
                              widgetTemplateMapping.draftId
                                ? "2px solid red"
                                : "none",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start", // Выравнивание влево
                          }}
                          onDragOver={(event) =>
                            handleDragOver(widgetTemplateMapping.draftId, event)
                          }
                          onDrop={(event) =>
                            handleDrop(
                              axis.sourceId,
                              event,
                              axis.widgetTemplateId,
                              widgetTemplateMapping.sourceId,
                            )
                          }
                          onDragLeave={handleDragLeave}
                        >
                          <Box
                            sx={{
                              height: "40px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              width: "100%",
                              backgroundColor:
                                widgetTemplateMapping.twoWayBinding
                                  ? "rgba(250, 0, 14, 1)"
                                  : "rgba(61, 58, 184, 1)",
                              paddingLeft: "19px",
                              paddingRight: "11px",
                            }}
                          >
                            <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                              {widgetTemplateMapping.name}
                              {(widgetTemplateMapping.required ||
                                (widgetTemplateMapping.required &&
                                  widgetTemplateMapping.multiple &&
                                  filteredWidgets.indexOf(axis) === 0)) && (
                                <span style={{ color: "red" }}>*</span>
                              )}
                            </TypographyMontserrat600>
                            {widgetMappings && filterWidgetMappings && (
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  gap: "14px",
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: "5px 11px",
                                    height: "30px",
                                    borderRadius: "6px",
                                    background: "rgba(65, 112, 255, 1)",
                                  }}
                                >
                                  <TypographyMontserrat500
                                    sx={{ fontSize: "16px" }}
                                  >
                                    {filterWidgetMappings?.columnName}
                                  </TypographyMontserrat500>
                                </Box>

                                <LightBlueIconButton
                                  sx={{ width: "30px", height: "30px" }}
                                  onClick={() => {
                                    store.dispatch(
                                      deleteWidgetDraftMappingAction(
                                        axis.sourceId,
                                        filterWidgetMappings?.draftId,
                                      ),
                                    );
                                  }}
                                >
                                  <CrossIcon />
                                </LightBlueIconButton>
                              </Box>
                            )}
                            {!widgetTemplateMapping.twoWayBinding && (
                              <Box
                                sx={{
                                  display: "flex",
                                  gap: "13px",
                                }}
                              >
                                <LightBlueIconButton
                                  sx={{ width: "30px", height: "30px" }}
                                  onClick={(event) => {
                                    setWidgetDraftId(axis.sourceId);
                                    setAnchorEl(event.currentTarget);
                                    setOpenModal(widgetTemplateMapping.draftId);
                                    setStorageId(
                                      filterWidgetMappings?.storageId,
                                    );
                                    setDatabaseId(
                                      filterWidgetMappings?.databaseId,
                                    );
                                    setTableName(
                                      filterWidgetMappings?.tableName,
                                    );
                                    setColumnName(
                                      filterWidgetMappings?.columnName,
                                    );
                                  }}
                                >
                                  <TypographyMontserrat500
                                    sx={{ color: "white", fontSize: "16px" }}
                                  >
                                    ...
                                  </TypographyMontserrat500>
                                </LightBlueIconButton>
                                <button
                                  onClick={() => {
                                    if (
                                      isOpenWidgetTemplateMapping.find(
                                        (itm) =>
                                          itm === widgetTemplateMapping.draftId,
                                      )
                                    ) {
                                      setIsOpenWidgetTemplateMapping((prev) => [
                                        ...prev.filter(
                                          (itm) =>
                                            itm !==
                                            widgetTemplateMapping.draftId,
                                        ),
                                      ]);
                                    } else {
                                      setIsOpenWidgetTemplateMapping((prev) => [
                                        ...prev,
                                        widgetTemplateMapping.draftId,
                                      ]);
                                    }
                                  }}
                                  className={classNames({
                                    "-rotate-90": isOpenAxis.find(
                                      (itm) => itm !== axis.id,
                                    ),
                                  })}
                                >
                                  <ShevronDownIcon
                                    width={24}
                                    height={24}
                                    color="white"
                                  />
                                </button>
                              </Box>
                            )}
                          </Box>
                        </Box>
                        {isOpenWidgetTemplateMapping.find(
                          (itm) => itm === widgetTemplateMapping.draftId,
                        ) && (
                          <>
                            <Stack
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                              sx={{
                                height: 40,
                                width: "100%",
                                pl: "19px",
                                pr: "11px",
                                backgroundColor: "rgba(61, 58, 184, 0.52)",
                              }}
                            >
                              <TypographyMontserrat600
                                sx={{ fontSize: "16px" }}
                              >
                                Stylization
                              </TypographyMontserrat600>
                              <button
                                onClick={() => {
                                  if (
                                    widgetTemplateMapping.draftId ===
                                    isOpenStylisation
                                  ) {
                                    setIsOpenStylisation("");
                                  } else {
                                    setIsOpenStylisation(
                                      widgetTemplateMapping.draftId,
                                    );
                                  }
                                }}
                                className={classNames({
                                  "-rotate-90": axis.id !== isOpenStylisation,
                                })}
                              >
                                <ShevronDownIcon
                                  width={24}
                                  height={24}
                                  color="white"
                                />
                              </button>
                            </Stack>
                            {widgetTemplateMapping.draftId ===
                              isOpenStylisation && <WidgetTabTable />}
                            <Stack
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                              sx={{
                                height: 40,
                                width: "100%",
                                pl: "19px",
                                pr: "11px",
                                backgroundColor: "rgba(61, 58, 184, 0.52)",
                              }}
                            >
                              <TypographyMontserrat600
                                sx={{ fontSize: "16px" }}
                              >
                                Filter
                              </TypographyMontserrat600>
                              <button
                                onClick={() => {
                                  if (
                                    widgetTemplateMapping.draftId ===
                                    isOpenFilter
                                  ) {
                                    setIsOpenFilter("");
                                  } else {
                                    setIsOpenFilter(
                                      widgetTemplateMapping.draftId,
                                    );
                                  }
                                }}
                                className={classNames({
                                  "-rotate-90": axis.id !== isOpenFilter,
                                })}
                              >
                                <ShevronDownIcon
                                  width={24}
                                  height={24}
                                  color="white"
                                />
                              </button>
                            </Stack>
                            {widgetTemplateMapping.draftId === isOpenFilter && (
                              <WidgetFilterTabTable
                                widgetDraftId={axis.sourceId}
                                widgetMapping={widgetMappings}
                              />
                            )}
                          </>
                        )}
                        {openModal === widgetTemplateMapping.draftId && (
                          <MenuWidgetTable
                            setOpenStorageData={setOpenStorageData}
                            widgetTemplateMapping={widgetTemplateMapping}
                            widgetDraftId={widgetDraftId}
                            openModal={openModal}
                            anchorEl={anchorEl}
                            setOpenModal={setOpenModal}
                            widgetTemplateId={axis.widgetTemplateId}
                            setOpenEditConfigurationComponents={
                              setOpenEditConfigurationComponents
                            }
                            widgetMappingDraftId={filterWidgetMappings?.draftId}
                            setWidgetTemplateDraftId={setWidgetTemplateDraftId}
                          />
                        )}
                        <EditConfigurationComponents
                          openModal={openEditConfigurationComponents}
                          handleCloseModal={async () => {
                            setOpenEditConfigurationComponents(false);
                            await publishWidgetTemplateDraft(
                              widgetTemplateDraftId,
                            );
                            store.dispatch(
                              getWidgetTemplateMappingsAction(
                                axis.widgetTemplateId,
                                setWidgetTemplateDraftId,
                              ),
                            );
                          }}
                          draftId={""}
                          widgetTemplateDraftId={widgetTemplateDraftId}
                        />
                      </Box>
                    );
                  })}
                </Box>
              )}
          </Box>
        </Box>
      ))}
      <WidgetMappingsModal
        open={isWidgetMappingsOpen}
        widgetDraftId={widgetDraftId}
        onClose={() => setWidgetMappingsOpen(false)}
      />
      <StorageDataModal
        open={openStorageData}
        onClose={() => setOpenStorageData(false)}
        storageId={storageId}
        databaseId={databaseId}
        tableName={tableName}
        columnName={columnName}
      />
    </Box>
  );
};

export default WidgetTable;

// import React, { useEffect, useState } from "react";
// import { Box, Stack } from "@mui/system";
// import {
//   TypographyMontserrat500,
//   TypographyMontserrat600,
// } from "@/src/styles/muiStyledGlobal";
// import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
// import { CrossIcon } from "@/public/icons/Cross.icon";
// import classNames from "classnames";
// import { ShevronDownIcon } from "@/assets/icons";
// import WidgetTabTable from "./WidgetTabTable";
// import WidgetFilterTabTable from "./WidgetFilterTabTable/WidgetFilterTabTable";
// import WidgetMappingsModal from "./WidgetMappingsModal";
// import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
// import { IStorageTemp } from "@/src/models/IStorage";
// import { store } from "@/src/store/store";
// import { createWidgetMappingActions } from "@/src/store/actions/createWidgetMappingActions";
// import { getWidgetTemplateMappingsAction } from "@/src/store/actions/getWidgetTemplateMappingsAction";
// import { deleteWidgetDraftMappingAction } from "@/src/store/actions/deleteWidgetMappingAction";
// import StorageDataModal from "./StorageDataModal";
// import MenuWidgetTable from "./MenuWidgetTable";
// import { EditConfigurationComponents } from "../../AllModals/WidgetConfigurationModal/ConfigurationComponents/EditConfigurationComponents";
// import { publishWidgetTemplateDraft } from "@/src/requests/Mapping/publishWidgetTemplateDraft";

// const WidgetTable = ({
//   openMenu,
//   setOpenMenu,
//   draggedItem,
//   setDraggedItem,
//   currentStorage,
// }: {
//   openMenu: boolean;
//   setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
//   draggedItem: any;
//   setDraggedItem: React.Dispatch<any>;
//   currentStorage: IStorageTemp | null;
// }) => {
//   const [draggingOverIndex, setDraggingOverIndex] = useState<
//     string | undefined
//   >(undefined);
//   const [openStorageData, setOpenStorageData] = useState(false);
//   const [widgetDraftId, setWidgetDraftId] = useState<string>();
//   const [openEditConfigurationComponents, setOpenEditConfigurationComponents] =
//     useState<boolean>(false);

//   const [openModal, setOpenModal] = useState("");
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
//   const [isWidgetMappingsOpen, setWidgetMappingsOpen] = useState(false);
//   const [storageId, setStorageId] = useState<string>();
//   const [databaseId, setDatabaseId] = useState<string>();
//   const [tableName, setTableName] = useState<string>();
//   const [columnName, setColumnName] = useState<string>();

//   const { widgets, widgetTemplateMappings, widgetMappings, targetWidget } =
//     useAppSelector((state) => state.dashboard);

//   const [isOpenAxis, setIsOpenAxis] = useState<string[]>([]);
//   const [isOpenWidgetTemplateMapping, setIsOpenWidgetTemplateMapping] =
//     useState<string[]>([]);
//   const [isOpenStylisation, setIsOpenStylisation] = useState<
//     string | undefined
//   >();
//   const [isOpenFilter, setIsOpenFilter] = useState<string | undefined>();
//   const [widgetTemplateDraftId, setWidgetTemplateDraftId] = useState("");

//   useEffect(() => {
//     // Инициализируем только для targetWidget, если он есть
//     if (targetWidget) {
//       setIsOpenAxis([targetWidget.id]);
//     }
//     if (widgetTemplateMappings) {
//       setIsOpenWidgetTemplateMapping(
//         widgetTemplateMappings.map((i) => i.draftId),
//       );
//     }
//   }, [targetWidget, widgetTemplateMappings]);

//   useEffect(() => {
//     if (targetWidget) {
//       store.dispatch(
//         getWidgetTemplateMappingsAction(
//           targetWidget.widgetTemplateId,
//           setWidgetTemplateDraftId,
//         ),
//       );
//     }
//   }, [targetWidget]);

//   const handleDragOver = (
//     index: string | undefined,
//     event: React.DragEvent<HTMLDivElement>,
//   ) => {
//     event.preventDefault();
//     setDraggingOverIndex(index);
//   };

//   const handleDrop = async (
//     index: string | undefined,
//     event: React.DragEvent<HTMLDivElement>,
//     widgetTemplateId: string,
//     widgetTemplateMappingId: string,
//   ) => {
//     event.preventDefault();
//     setDraggingOverIndex(undefined);

//     // if (currentStorage && index) {
//     store.dispatch(
//       createWidgetMappingActions(
//         widgetTemplateMappingId,
//         draggedItem.index,
//         //@ts-ignore
//         currentStorage?.id,
//         "default",
//         draggedItem.name,
//         index,
//       ),
//     );
//     // }
//   };

//   const handleDragLeave = () => {
//     setDraggingOverIndex(undefined);
//   };

//   // Фильтруем widgets, чтобы отображать только targetWidget
//   const filteredWidgets = targetWidget ? [targetWidget] : [];

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         flexDirection: "column",
//         gap: "4px",
//         maxWidth: "xl",
//         width: "100%",
//       }}
//     >
//       {filteredWidgets.map((axis, index) => (
//         <Box
//           key={index}
//           sx={{
//             width: "100%",
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//           }}
//         >
//           <Box
//             sx={{
//               width: "100%",
//             }}
//           >
//             <Box
//               sx={{
//                 height: "40px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 width: "100%",
//                 backgroundColor: "rgba(61, 58, 184, 1)",
//                 paddingLeft: "19px",
//                 paddingRight: "11px",
//               }}
//             >
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   gap: "14px",
//                 }}
//               >
//                 <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
//                   {axis.name}
//                 </TypographyMontserrat600>
//               </Box>

//               <button
//                 onClick={() => {
//                   if (isOpenAxis.find((i) => i === axis.id)) {
//                     setIsOpenAxis((prev) => [
//                       ...prev.filter((i) => i !== axis.id),
//                     ]);
//                   } else {
//                     setIsOpenAxis((prev) => [...prev, axis.id]);
//                   }
//                 }}
//                 className={classNames({
//                   "-rotate-90": isOpenAxis.find((i) => i !== axis.id),
//                 })}
//               >
//                 <ShevronDownIcon width={24} height={24} color="white" />
//               </button>
//             </Box>
//             {isOpenAxis.find((i) => i === axis.id) &&
//               widgetTemplateMappings && (
//                 <Box>
//                   {widgetTemplateMappings.map((widgetTemplateMapping, i) => {
//                     const filterWidgetMappings = widgetMappings?.mappings.find(
//                       (mapping) =>
//                         mapping.widgetTemplateMappingId ===
//                         widgetTemplateMapping.sourceId,
//                     );

//                     return (
//                       <Box key={i}>
//                         {!filterWidgetMappings &&
//                           widgetTemplateMapping.required && (
//                             <Stack
//                               sx={{
//                                 maxWidth: "300px",
//                                 padding: "5px 18px",
//                                 border: "1px solid rgba(250, 29, 69, 1)",
//                                 borderRadius: "6px",
//                               }}
//                             >
//                               <TypographyMontserrat500
//                                 fontSize="16px"
//                                 sx={{
//                                   color: "rgba(250, 29, 69, 1)",
//                                 }}
//                               >
//                                 Link required component
//                               </TypographyMontserrat500>
//                             </Stack>
//                           )}
//                         {widgetMappings && filterWidgetMappings && (
//                           <Stack
//                             direction="row"
//                             justifyContent="center"
//                             alignItems="center"
//                             padding="16px"
//                           >
//                             <Stack
//                               sx={{
//                                 maxWidth: "300px",
//                                 padding: "5px 18px",
//                                 border: "1px solid white",
//                                 borderRadius: "6px",
//                               }}
//                             >
//                               <TypographyMontserrat500
//                                 fontSize="16px"
//                                 sx={{
//                                   color: "white",
//                                 }}
//                               >
//                                 Linked
//                               </TypographyMontserrat500>
//                             </Stack>
//                           </Stack>
//                         )}
//                         <Box
//                           sx={{
//                             width: "100%",
//                             border:
//                               draggingOverIndex ===
//                               widgetTemplateMapping.draftId
//                                 ? "2px solid red"
//                                 : "none",
//                             display: "flex",
//                             flexDirection: "column",
//                             alignItems: "center",
//                           }}
//                           onDragOver={(event) =>
//                             handleDragOver(widgetTemplateMapping.draftId, event)
//                           }
//                           onDrop={(event) =>
//                             handleDrop(
//                               axis.sourceId,
//                               event,
//                               axis.widgetTemplateId,
//                               widgetTemplateMapping.sourceId,
//                             )
//                           }
//                           onDragLeave={handleDragLeave}
//                         >
//                           <Box
//                             sx={{
//                               height: "40px",
//                               display: "flex",
//                               alignItems: "center",
//                               justifyContent: "space-between",
//                               width: "100%",
//                               backgroundColor:
//                                 widgetTemplateMapping.twoWayBinding
//                                   ? "rgba(250, 0, 14, 1)"
//                                   : "rgba(61, 58, 184, 1)",
//                               paddingLeft: "19px",
//                               paddingRight: "11px",
//                             }}
//                           >
//                             <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
//                               {widgetTemplateMapping.name}
//                               {(widgetTemplateMapping.required ||
//                                 (widgetTemplateMapping.required &&
//                                   widgetTemplateMapping.multiple &&
//                                   filteredWidgets.indexOf(axis) === 0)) && (
//                                 <span style={{ color: "red" }}>*</span>
//                               )}
//                             </TypographyMontserrat600>
//                             {widgetMappings && filterWidgetMappings && (
//                               <Box
//                                 sx={{
//                                   display: "flex",
//                                   justifyContent: "center",
//                                   alignItems: "center",
//                                   gap: "14px",
//                                 }}
//                               >
//                                 <Box
//                                   sx={{
//                                     display: "flex",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                     padding: "5px 11px",
//                                     height: "30px",
//                                     borderRadius: "6px",
//                                     background: "rgba(65, 112, 255, 1)",
//                                   }}
//                                 >
//                                   <TypographyMontserrat500
//                                     sx={{ fontSize: "16px" }}
//                                   >
//                                     {filterWidgetMappings?.columnName}
//                                   </TypographyMontserrat500>
//                                 </Box>

//                                 <LightBlueIconButton
//                                   sx={{ width: "30px", height: "30px" }}
//                                   onClick={() => {
//                                     store.dispatch(
//                                       deleteWidgetDraftMappingAction(
//                                         axis.sourceId,
//                                         filterWidgetMappings?.draftId,
//                                       ),
//                                     );
//                                   }}
//                                 >
//                                   <CrossIcon />
//                                 </LightBlueIconButton>
//                               </Box>
//                             )}
//                             {!widgetTemplateMapping.twoWayBinding && (
//                               <Box
//                                 sx={{
//                                   display: "flex",
//                                   gap: "13px",
//                                 }}
//                               >
//                                 <LightBlueIconButton
//                                   sx={{ width: "30px", height: "30px" }}
//                                   onClick={(event) => {
//                                     setWidgetDraftId(axis.sourceId);
//                                     setAnchorEl(event.currentTarget);
//                                     setOpenModal(widgetTemplateMapping.draftId);
//                                     setStorageId(
//                                       filterWidgetMappings?.storageId,
//                                     );
//                                     setDatabaseId(
//                                       filterWidgetMappings?.databaseId,
//                                     );
//                                     setTableName(
//                                       filterWidgetMappings?.tableName,
//                                     );
//                                     setColumnName(
//                                       filterWidgetMappings?.columnName,
//                                     );
//                                   }}
//                                 >
//                                   <TypographyMontserrat500
//                                     sx={{ color: "white", fontSize: "16px" }}
//                                   >
//                                     ...
//                                   </TypographyMontserrat500>
//                                 </LightBlueIconButton>
//                                 <button
//                                   onClick={() => {
//                                     if (
//                                       isOpenWidgetTemplateMapping.find(
//                                         (itm) =>
//                                           itm === widgetTemplateMapping.draftId,
//                                       )
//                                     ) {
//                                       setIsOpenWidgetTemplateMapping((prev) => [
//                                         ...prev.filter(
//                                           (itm) =>
//                                             itm !==
//                                             widgetTemplateMapping.draftId,
//                                         ),
//                                       ]);
//                                     } else {
//                                       setIsOpenWidgetTemplateMapping((prev) => [
//                                         ...prev,
//                                         widgetTemplateMapping.draftId,
//                                       ]);
//                                     }
//                                   }}
//                                   className={classNames({
//                                     "-rotate-90": isOpenAxis.find(
//                                       (itm) => itm !== axis.id,
//                                     ),
//                                   })}
//                                 >
//                                   <ShevronDownIcon
//                                     width={24}
//                                     height={24}
//                                     color="white"
//                                   />
//                                 </button>
//                               </Box>
//                             )}
//                           </Box>
//                         </Box>
//                         {isOpenWidgetTemplateMapping.find(
//                           (itm) => itm === widgetTemplateMapping.draftId,
//                         ) && (
//                           <>
//                             <Stack
//                               direction="row"
//                               alignItems="center"
//                               justifyContent="space-between"
//                               sx={{
//                                 height: 40,
//                                 width: "100%",
//                                 pl: "19px",
//                                 pr: "11px",
//                                 backgroundColor: "rgba(61, 58, 184, 0.52)",
//                               }}
//                             >
//                               <TypographyMontserrat600
//                                 sx={{ fontSize: "16px" }}
//                               >
//                                 Stylization
//                               </TypographyMontserrat600>
//                               <button
//                                 onClick={() => {
//                                   if (
//                                     widgetTemplateMapping.draftId ===
//                                     isOpenStylisation
//                                   ) {
//                                     setIsOpenStylisation("");
//                                   } else {
//                                     setIsOpenStylisation(
//                                       widgetTemplateMapping.draftId,
//                                     );
//                                   }
//                                 }}
//                                 className={classNames({
//                                   "-rotate-90": axis.id !== isOpenStylisation,
//                                 })}
//                               >
//                                 <ShevronDownIcon
//                                   width={24}
//                                   height={24}
//                                   color="white"
//                                 />
//                               </button>
//                             </Stack>
//                             {widgetTemplateMapping.draftId ===
//                               isOpenStylisation && <WidgetTabTable />}
//                             <Stack
//                               direction="row"
//                               alignItems="center"
//                               justifyContent="space-between"
//                               sx={{
//                                 height: 40,
//                                 width: "100%",
//                                 pl: "19px",
//                                 pr: "11px",
//                                 backgroundColor: "rgba(61, 58, 184, 0.52)",
//                               }}
//                             >
//                               <TypographyMontserrat600
//                                 sx={{ fontSize: "16px" }}
//                               >
//                                 Filter
//                               </TypographyMontserrat600>
//                               <button
//                                 onClick={() => {
//                                   if (
//                                     widgetTemplateMapping.draftId ===
//                                     isOpenFilter
//                                   ) {
//                                     setIsOpenFilter("");
//                                   } else {
//                                     setIsOpenFilter(
//                                       widgetTemplateMapping.draftId,
//                                     );
//                                   }
//                                 }}
//                                 className={classNames({
//                                   "-rotate-90": axis.id !== isOpenFilter,
//                                 })}
//                               >
//                                 <ShevronDownIcon
//                                   width={24}
//                                   height={24}
//                                   color="white"
//                                 />
//                               </button>
//                             </Stack>
//                             {widgetTemplateMapping.draftId === isOpenFilter && (
//                               <WidgetFilterTabTable
//                                 widgetDraftId={axis.sourceId}
//                                 widgetMapping={widgetMappings}
//                               />
//                             )}
//                           </>
//                         )}
//                         {openModal === widgetTemplateMapping.draftId && (
//                           <MenuWidgetTable
//                             setOpenStorageData={setOpenStorageData}
//                             widgetTemplateMapping={widgetTemplateMapping}
//                             widgetDraftId={widgetDraftId}
//                             openModal={openModal}
//                             anchorEl={anchorEl}
//                             setOpenModal={setOpenModal}
//                             widgetTemplateId={axis.widgetTemplateId}
//                             setOpenEditConfigurationComponents={
//                               setOpenEditConfigurationComponents
//                             }
//                             widgetMappingDraftId={filterWidgetMappings?.draftId}
//                             setWidgetTemplateDraftId={setWidgetTemplateDraftId}
//                           />
//                         )}
//                         <EditConfigurationComponents
//                           openModal={openEditConfigurationComponents}
//                           handleCloseModal={async () => {
//                             setOpenEditConfigurationComponents(false);
//                             await publishWidgetTemplateDraft(
//                               widgetTemplateDraftId,
//                             );
//                             store.dispatch(
//                               getWidgetTemplateMappingsAction(
//                                 axis.widgetTemplateId,
//                                 setWidgetTemplateDraftId,
//                               ),
//                             );
//                           }}
//                           draftId={""}
//                           widgetTemplateDraftId={widgetTemplateDraftId}
//                         />
//                       </Box>
//                     );
//                   })}
//                 </Box>
//               )}
//           </Box>
//         </Box>
//       ))}
//       <WidgetMappingsModal
//         open={isWidgetMappingsOpen}
//         widgetDraftId={widgetDraftId}
//         onClose={() => setWidgetMappingsOpen(false)}
//       />
//       <StorageDataModal
//         open={openStorageData}
//         onClose={() => setOpenStorageData(false)}
//         storageId={storageId}
//         databaseId={databaseId}
//         tableName={tableName}
//         columnName={columnName}
//       />
//     </Box>
//   );
// };

// export default WidgetTable;
