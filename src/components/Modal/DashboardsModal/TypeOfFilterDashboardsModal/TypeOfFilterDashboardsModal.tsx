// import React, { useEffect, useState } from "react";
// import { Button } from "../../../UI/Button/Button";
// import { CrossIcon } from "@/public/icons/Cross.icon";
// import { Stack } from "@mui/system";
// import {
//   BigGreyButton,
//   BigLightBlueButton,
//   TypographyMontserrat500,
//   TypographyMontserrat600,
// } from "@/src/styles/muiStyledGlobal";
// import { OptionType, Select } from "../../../UI/Select/Select";
// import { CustomCheckbox } from "../../../CustomChecbox/CustomCheckbox";
// import { Switch } from "@mui/material";
// import { SettingIcon } from "@/public/icons/Setting.icon";
// import { store } from "@/src/store/store";
// import { appActions } from "@/src/store/slices/app.slice";
// import TypeModal from "./TypeModal";
// import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
// import { storagesAPI } from "@/src/store/api/storagesAPI";
// import { useSearchParams } from "next/navigation";
// import { getCurrentStorageDbAction } from "@/src/store/actions/getCurrentStorageDbAction";
// import { CustomInput } from "@/src/components/common/CustomInput/CustomInput";
// import { createWidgetGeneratorAction } from "@/src/store/actions/WidgetGenerator/createWidgetGeneratorAction";
// import { WidgetGeneratorMapping } from "@/src/requests/Dashboard/WidgetGenerator/interfaces";
// import { getWidgetGeneratorByIdAction } from "@/src/store/actions/WidgetGenerator/getWidgetGeneratorByIdAction";
// import { updateWidgetGeneratorAction } from "@/src/store/actions/WidgetGenerator/updateWidgetGeneratorAction";
// import {
//   dashboardActions,
//   DashboardWidget,
// } from "@/src/store/slices/dashboard.slice";
// import { getWidgetTemplateById } from "@/src/requests/getWidgetTemplateById";
// import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";

// const TypeOfFilterDashboardsModal = ({
//   dashboardRect,
//   widgetGeneratorId,
// }: {
//   widgetGeneratorId?: string;
//   dashboardRect: DOMRect | null;
// }) => {
//   useEffect(() => {
//     if (widgetGeneratorId) {
//       store.dispatch(getWidgetGeneratorByIdAction(widgetGeneratorId));
//     }
//   }, [widgetGeneratorId]);

//   const searchParams = useSearchParams();
//   const departmentId = searchParams.get("departmentId");
//   const {
//     widgetGenerator,
//     dashboard,
//     currentStorageDb,
//     widgets,
//     tempDashboard,
//   } = useAppSelector((state) => state.dashboard);

//   const { data: storages } = storagesAPI.useGetAllStoragesQuery(
//     { departmentId: departmentId as string },
//     { skip: !departmentId },
//   );

//   const storageNames: OptionType[] =
//     storages?.content.map((storage) => ({
//       value: storage.id,
//       label: storage.name,
//     })) ?? [];

//   type FilterBlock = {
//     storage?: OptionType;
//     table?: OptionType;
//     column?: OptionType;
//   };

//   const [filters, setFilters] = useState<FilterBlock[]>([
//     { storage: undefined, table: undefined, column: undefined },
//   ]);

//   const [name, setName] = useState("");
//   const types = ["Slider", "Buttons", "Checkbox", "Date", "Select", "Input"];
//   const [openModal, setOpenModal] = useState(false);
//   const [activeType, setActiveType] = useState<string>("Slider");

//   const [headerColor, setHeaderColor] = useState("#4170FF");
//   const [backgroundColor, setBackgroundColor] = useState("#10161C");
//   const [sliderColor, setSliderColor] = useState("#4170FF");
//   const [fontStyle, setFontStyle] = useState("normal");
//   const [fontItalic, setFontItalic] = useState(false);
//   const [fontUnderline, setFontUnderline] = useState(false);
//   const [fontColor, setFontColor] = useState("#FFFFFF");
//   const [fontSize, setFontSize] = useState(20);
//   const [showHeader, setShowHeader] = useState(false);
//   const [showAll, setShowAll] = useState(false);
//   const [multipleChoice, setMultipleChoice] = useState(false);
//   const [searchByClickOnButton, setSearchByClickOnButton] = useState(false);
//   const [clickBlockColor, setClickBlockColor] = useState("#4170FF");
//   const [checkboxColor, setCheckboxColor] = useState("#4170FF");
//   const [icon, setIcon] = useState("");
//   const [activeSelect, setActiveSelect] = useState("#4170FF");

//   useEffect(() => {
//     if (widgetGenerator) {
//       setName(widgetGenerator.name);
//       setActiveType(
//         widgetGenerator.type.charAt(0).toUpperCase() +
//           widgetGenerator.type.slice(1).toLowerCase(),
//       );
//       setHeaderColor(widgetGenerator.settings.headerColor ?? "#4170FF");
//       setBackgroundColor(
//         widgetGenerator.settings.backgroundColor ?? "#10161C80)",
//       );
//       setSliderColor(widgetGenerator.settings.sliderColor ?? "#4170FF");
//       setFontStyle(widgetGenerator.settings.fontStyle ?? "normal");
//       setFontItalic(!!widgetGenerator.settings.fontItalic);
//       setFontUnderline(!!widgetGenerator.settings.fontUnderline);
//       setFontColor(widgetGenerator.settings.fontColor ?? "#FFFFFF");
//       setFontSize(widgetGenerator.settings.fontSize ?? 20);
//       setShowHeader(!!widgetGenerator.settings.showHeader);
//       setShowAll(!!widgetGenerator.settings.showAll);
//       setMultipleChoice(!!widgetGenerator.settings.multipleChoice);
//       setSearchByClickOnButton(
//         !!widgetGenerator.settings.searchByClickOnButton,
//       );
//       setClickBlockColor(widgetGenerator.settings.clickBlockColor ?? "#4170FF");
//       setCheckboxColor(widgetGenerator.settings.checkboxColor ?? "#4170FF");
//       setIcon(widgetGenerator.settings.icon ?? "");
//       setActiveSelect(widgetGenerator.settings.activeSelect ?? "#4170FF");
//     }
//   }, [widgetGenerator]);

//   useEffect(() => {
//     if (widgetGenerator?.mappings && storages?.content) {
//       const mappedFilters: FilterBlock[] = widgetGenerator.mappings.map(
//         (mapItem) => {
//           const storage = storages.content.find(
//             (s) => s.id === mapItem.storageId,
//           );

//           return {
//             storage: mapItem.storageId
//               ? {
//                   value: mapItem.storageId,
//                   label: storage?.name || "Unknown storage",
//                 }
//               : undefined,
//             table: mapItem.tableName
//               ? { value: mapItem.tableName, label: mapItem.tableName }
//               : undefined,
//             column: mapItem.columnName
//               ? { value: mapItem.columnName, label: mapItem.columnName }
//               : undefined,
//           };
//         },
//       );

//       setFilters(mappedFilters);
//     }
//   }, [widgetGenerator, storages]);

//   const props = {
//     headerColor,
//     setHeaderColor,
//     backgroundColor,
//     setBackgroundColor,
//     sliderColor,
//     setSliderColor,
//     fontStyle,
//     setFontStyle,
//     fontItalic,
//     setFontItalic,
//     fontUnderline,
//     setFontUnderline,
//     fontColor,
//     setFontColor,
//     fontSize,
//     setFontSize,
//     showHeader,
//     setShowHeader,
//     showAll,
//     setShowAll,
//     multipleChoice,
//     setMultipleChoice,
//     searchByClickOnButton,
//     setSearchByClickOnButton,
//     activeType,
//     openModal,
//     handleCloseModal: () => setOpenModal(false),
//     clickBlockColor,
//     setClickBlockColor,
//     checkboxColor,
//     setCheckboxColor,
//     icon,
//     setIcon,
//     activeSelect,
//     setActiveSelect,
//   };

//   const close = () => {
//     store.dispatch(appActions.clearModalContent());
//   };

//   const handleAddFilter = () => {
//     setFilters([
//       ...filters,
//       { storage: undefined, table: undefined, column: undefined },
//     ]);
//   };

//   const handleRemoveFilter = (index: number) => {
//     setFilters((prev) => prev.filter((_, i) => i !== index));
//   };

//   const handleChangeStorage = (index: number, value: OptionType) => {
//     const updated = [...filters];
//     updated[index].storage = value;
//     updated[index].table = undefined;
//     updated[index].column = undefined;
//     const databaseId = storages?.content.find(
//       (storage) => storage.id === value.value,
//     )?.databaseId;
//     store.dispatch(getCurrentStorageDbAction(value.value, databaseId));
//     setFilters(updated);
//   };

//   const handleChangeTable = (index: number, value: OptionType) => {
//     const updated = [...filters];
//     updated[index].table = value;
//     updated[index].column = undefined;
//     setFilters(updated);
//   };

//   const handleChangeColumn = (index: number, value: OptionType) => {
//     const updated = [...filters];
//     updated[index].column = value;
//     setFilters(updated);
//   };

//   const isColliding = (a: DashboardWidget, b: DashboardWidget, padding = 5) => {
//     return !(
//       a.x + a.w + padding <= b.x ||
//       a.x >= b.x + b.w + padding ||
//       a.y + a.h + padding <= b.y ||
//       a.y >= b.y + b.h + padding
//     );
//   };

//   const findFreePosition = async (
//     widgetTemplateId: string,
//     step = 20,
//     padding = 5,
//   ): Promise<DashboardWidget | null> => {
//     const widgetTemplate = await getWidgetTemplateById(widgetTemplateId);
//     if (!dashboardRect) return null;

//     const widgetWidth = widgetTemplate.preferredWidth ?? 200;
//     const widgetHeight = widgetTemplate.preferredHeight ?? 200;

//     const maxX = dashboardRect.width;
//     const maxY = dashboardRect.height;

//     for (let y = 0; y + widgetHeight + padding <= maxY; y += step) {
//       for (let x = 0; x + widgetWidth + padding <= maxX; x += step) {
//         const candidate: DashboardWidget = {
//           id: widgetTemplate.id,
//           x,
//           y,
//           w: widgetWidth,
//           h: widgetHeight,
//           widgetTemplateId: widgetTemplate.id,
//           type: "INFO_BLOCK",
//           preferredWidth: widgetWidth,
//           preferredHeight: widgetHeight,
//           name: widgetTemplate.name,
//           sourceId: "",
//           widgetId: "",
//           htmlRootUrl: widgetTemplate.htmlRootUrl,
//         };

//         const collides = widgets.some((w) =>
//           isColliding(candidate, w, padding),
//         );

//         if (!collides) {
//           return candidate;
//         }
//       }
//     }

//     return null;
//   };

//   const handleSave = async () => {
//     const transformedFilters: WidgetGeneratorMapping[] = filters
//       .filter(
//         (filter) =>
//           filter.storage?.value && filter.table?.value && filter.column?.value,
//       )
//       .map((filter) => ({
//         storageId: filter.storage!.value,
//         tableName: filter.table!.value,
//         columnName: filter.column!.value,
//       }));

//     const commonSettings = {
//       headerColor,
//       backgroundColor,
//       showHeader,
//       fontStyle,
//       fontItalic,
//       fontUnderline,
//       fontColor,
//       fontSize,
//     };

//     const typeSpecificSettings: Record<string, Record<string, any>> = {
//       Slider: { sliderColor },
//       Buttons: { clickBlockColor, showAll, multipleChoice },
//       Checkbox: { checkboxColor },
//       Date: { icon, searchByClickOnButton },
//       Select: { activeSelect, multipleChoice },
//       Input: { icon, searchByClickOnButton },
//     };

//     const settings = {
//       ...commonSettings,
//       ...(typeSpecificSettings[activeType] || {}),
//     };

//     if (widgetGeneratorId) {
//       store.dispatch(
//         updateWidgetGeneratorAction(
//           widgetGeneratorId,
//           activeType.toUpperCase(),
//           name,
//           transformedFilters,
//           settings,
//         ),
//       );
//     } else if (dashboard?.id) {
//       const result = await store.dispatch(
//         createWidgetGeneratorAction({
//           dashboardId: dashboard.id,
//           type: activeType.toUpperCase(),
//           name,
//           mappings: transformedFilters,
//           settings,
//         }),
//       );

//       if (createWidgetGeneratorAction.fulfilled.match(result)) {
//         const newGenerator = result.payload;
//         const newWidget = await findFreePosition(newGenerator.widgetTemplateId);
//         if (newWidget) {
//           const content = await createWidgetDraftRequest(
//             tempDashboard?.draftId,
//             newWidget.widgetTemplateId,
//             newWidget.name,
//             newWidget.x,
//             newWidget.y,
//             newWidget.preferredWidth,
//             newWidget?.preferredHeight,
//             "",
//             "",
//           );
//           const widget = {
//             id: crypto.randomUUID(),
//             type: newWidget.type,
//             preferredWidth: content.preferredWidth || content.width,
//             preferredHeight: content.preferredHeight || content.height,
//             name: content.name,
//             widgetTemplateId: content.widgetTemplateId,
//             sourceId: content.draftId,
//             x: content.x,
//             y: content.y,
//             w: content.width,
//             h: content.height,
//             htmlRootUrl: content.htmlRootUrl,
//           };

//           store.dispatch(dashboardActions.addWidget(widget));
//         }
//       }
//     }
//   };

//   return (
//     <div
//       className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full"
//       style={{ width: "644px", maxHeight: "100vh", overflowY: "auto" }}
//     >
//       <div className="flex justify-between items-center mb-6">
//         <div className="font-medium">Type of Filter Dashboards</div>
//         <Button onClick={close} size="sm" icon={CrossIcon} />
//       </div>

//       <Stack
//         direction="column"
//         gap="10px"
//         alignItems="start"
//         width="100%"
//         paddingBottom="15px"
//       >
//         <TypographyMontserrat600 fontSize="16px">Name</TypographyMontserrat600>
//         <CustomInput
//           title=""
//           value={name}
//           handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//             setName(e.target.value)
//           }
//           error={false}
//           placeholder="Enter name"
//         />
//       </Stack>

//       <TypographyMontserrat600 fontSize="16px">
//         Filter Type
//       </TypographyMontserrat600>

//       <Stack
//         direction="column"
//         justifyContent="center"
//         alignItems="center"
//         gap="18px"
//         width="100%"
//         marginTop="11px"
//       >
//         {filters.map((filter, index) => {
//           const tableOptions: OptionType[] =
//             currentStorageDb?.tables.map((t) => ({
//               label: t.name,
//               value: t.name,
//             })) ?? [];

//           const currentTable = currentStorageDb?.tables.find(
//             (t) => t.name === filter.table?.value,
//           );

//           const typeFilters: Record<string, string[] | null> = {
//             Buttons: [
//               "TEXT",
//               "REAL",
//               "EXTERNAL_SELECT",
//               "SELECT",
//               "INTEGER",
//               "RATING",
//               "PROGRESS",
//               "NUMBER",
//             ],
//             Slider: ["NUMBER", "RATING", "PROGRESS", "DATE"],
//             Checkbox: [
//               "TEXT",
//               "EXTERNAL_SELECT",
//               "Directory",
//               "SELECT",
//               "RATING",
//               "PROGRESS",
//             ],
//             Date: ["DATE"],
//             Select: [
//               "TEXT",
//               "REAL",
//               "EXTERNAL_SELECT",
//               "SELECT",
//               "RATING",
//               "PROGRESS",
//               "INTEGER",
//               "NUMBER",
//             ],
//             Input: null,
//           };

//           const allowedTypes = typeFilters[activeType];
//           const columnOptions: OptionType[] =
//             currentTable?.columns
//               ?.filter(
//                 (col) =>
//                   col.nullable &&
//                   (!allowedTypes || allowedTypes.includes(col.type)),
//               )
//               .map((col) => ({
//                 label: col.name,
//                 value: col.name,
//               })) ?? [];

//           return (
//             <Stack
//               key={index}
//               direction="row"
//               gap="29px"
//               sx={{
//                 background: "#FFFFFF26",
//                 borderRadius: "6px",
//                 width: "100%",
//                 padding: "12px 11px 7px 12px",
//               }}
//             >
//               <Stack direction="column" gap="10px" width="100%">
//                 <Select
//                   activeOption={filter.storage}
//                   onChange={(value) => handleChangeStorage(index, value)}
//                   placeholder="storage_name"
//                   options={storageNames}
//                 />
//                 <Select
//                   activeOption={filter.table}
//                   onChange={(value) => handleChangeTable(index, value)}
//                   placeholder="table_name"
//                   options={tableOptions}
//                 />
//                 <Select
//                   activeOption={filter.column}
//                   onChange={(value) => handleChangeColumn(index, value)}
//                   placeholder="column_name"
//                   options={columnOptions}
//                 />
//               </Stack>
//               {index === filters.length - 1 && filters.length > 1 && (
//                 <Button
//                   size="sm"
//                   icon={CrossIcon}
//                   onClick={() => handleRemoveFilter(index)}
//                 />
//               )}
//             </Stack>
//           );
//         })}

//         <BigLightBlueButton sx={{ height: "30px" }} onClick={handleAddFilter}>
//           +
//         </BigLightBlueButton>

//         <Stack direction="column" gap="5px" alignItems="start" width="100%">
//           <TypographyMontserrat600>Filter Type</TypographyMontserrat600>
//           <Stack
//             direction="column"
//             alignItems="start"
//             gap="17px"
//             paddingLeft="12px"
//           >
//             {types.map((type, index) => (
//               <Stack key={index} direction="row" gap="21px" alignItems="center">
//                 <CustomCheckbox
//                   activeCheckbox={type === activeType}
//                   method={() => setActiveType(type)}
//                 />
//                 <TypographyMontserrat500 fontSize="16px" color="white">
//                   {type}
//                 </TypographyMontserrat500>
//                 {type === activeType && (
//                   <Button
//                     onClick={() => setOpenModal(true)}
//                     size="sm"
//                     icon={SettingIcon}
//                   />
//                 )}
//               </Stack>
//             ))}
//           </Stack>
//         </Stack>
//         <Stack direction="column" gap="9px" alignItems="start" width="100%">
//           <TypographyMontserrat500 fontSize="14px" color="white">
//             OR/AND
//           </TypographyMontserrat500>
//           <Stack direction="column" alignItems="start" paddingLeft="20px">
//             <Switch />
//           </Stack>
//         </Stack>

//         <Stack direction="row" justifyContent="end" gap="14px" width="100%">
//           <BigGreyButton>Back</BigGreyButton>
//           <BigLightBlueButton onClick={handleSave}>Save</BigLightBlueButton>
//         </Stack>
//       </Stack>

//       <TypeModal props={props} />
//     </div>
//   );
// };

// export default TypeOfFilterDashboardsModal;

import React, { useEffect, useState } from "react";
import { Button } from "../../../UI/Button/Button";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { Stack } from "@mui/system";
import {
  BigGreyButton,
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { OptionType, Select } from "../../../UI/Select/Select";
import { CustomCheckbox } from "../../../CustomChecbox/CustomCheckbox";
import { Switch } from "@mui/material";
import { SettingIcon } from "@/public/icons/Setting.icon";
import { store } from "@/src/store/store";
import { appActions } from "@/src/store/slices/app.slice";
import TypeModal from "./TypeModal";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { storagesAPI } from "@/src/store/api/storagesAPI";
import { useSearchParams } from "next/navigation";
import { getCurrentStorageDbRequest } from "@/src/requests/getCurrentStorageDbRequest";
import { CustomInput } from "@/src/components/common/CustomInput/CustomInput";
import { createWidgetGeneratorAction } from "@/src/store/actions/WidgetGenerator/createWidgetGeneratorAction";
import { WidgetGeneratorMapping } from "@/src/requests/Dashboard/WidgetGenerator/interfaces";
import { getWidgetGeneratorByIdAction } from "@/src/store/actions/WidgetGenerator/getWidgetGeneratorByIdAction";
import { updateWidgetGeneratorAction } from "@/src/store/actions/WidgetGenerator/updateWidgetGeneratorAction";
import {
  dashboardActions,
  DashboardWidget,
  WidgetType,
} from "@/src/store/slices/dashboard.slice";
import { getWidgetTemplateById } from "@/src/requests/getWidgetTemplateById";
import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";

const TypeOfFilterDashboardsModal = ({
  dashboardRect,
  widgetGeneratorId,
}: {
  widgetGeneratorId?: string;
  dashboardRect: DOMRect | null;
}) => {
  const searchParams = useSearchParams();
  const departmentId = searchParams.get("departmentId");

  const { widgetGenerator, dashboard, widgets, tempDashboard } = useAppSelector(
    (state) => state.dashboard,
  );

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId as string },
    { skip: !departmentId },
  );

  const storageNames: OptionType[] =
    storages?.content.map((storage) => ({
      value: storage.id,
      label: storage.name,
    })) ?? [];

  type FilterBlock = {
    storage?: OptionType;
    table?: OptionType;
    column?: OptionType;
  };

  const [filters, setFilters] = useState<FilterBlock[]>([
    { storage: undefined, table: undefined, column: undefined },
  ]);

  const [storageDbByStorageId, setStorageDbByStorageId] = useState<
    Record<string, any>
  >({});

  const [name, setName] = useState("");
  const types = ["Slider", "Buttons", "Checkbox", "Date", "Select", "Input"];
  const [openModal, setOpenModal] = useState(false);
  const [activeType, setActiveType] = useState<string>("Slider");

  const [headerColor, setHeaderColor] = useState("#4170FF");
  const [backgroundColor, setBackgroundColor] = useState("#10161C");
  const [sliderColor, setSliderColor] = useState("#4170FF");
  const [fontStyle, setFontStyle] = useState("normal");
  const [fontItalic, setFontItalic] = useState(false);
  const [fontUnderline, setFontUnderline] = useState(false);
  const [fontColor, setFontColor] = useState("#FFFFFF");
  const [fontSize, setFontSize] = useState(20);
  const [showHeader, setShowHeader] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [multipleChoice, setMultipleChoice] = useState(false);
  const [searchByClickOnButton, setSearchByClickOnButton] = useState(false);
  const [clickBlockColor, setClickBlockColor] = useState("#4170FF");
  const [checkboxColor, setCheckboxColor] = useState("#4170FF");
  const [icon, setIcon] = useState("");
  const [activeSelect, setActiveSelect] = useState("#4170FF");

  useEffect(() => {
    if (widgetGeneratorId) {
      store.dispatch(getWidgetGeneratorByIdAction(widgetGeneratorId));
    }
  }, [widgetGeneratorId]);

  useEffect(() => {
    if (widgetGenerator) {
      setName(widgetGenerator.name);
      setActiveType(
        widgetGenerator.type.charAt(0).toUpperCase() +
          widgetGenerator.type.slice(1).toLowerCase(),
      );
      setHeaderColor(widgetGenerator.settings.headerColor ?? "#4170FF");
      setBackgroundColor(
        widgetGenerator.settings.backgroundColor ?? "#10161C80)",
      );
      setSliderColor(widgetGenerator.settings.sliderColor ?? "#4170FF");
      setFontStyle(widgetGenerator.settings.fontStyle ?? "normal");
      setFontItalic(!!widgetGenerator.settings.fontItalic);
      setFontUnderline(!!widgetGenerator.settings.fontUnderline);
      setFontColor(widgetGenerator.settings.fontColor ?? "#FFFFFF");
      setFontSize(widgetGenerator.settings.fontSize ?? 20);
      setShowHeader(!!widgetGenerator.settings.showHeader);
      setShowAll(!!widgetGenerator.settings.showAll);
      setMultipleChoice(!!widgetGenerator.settings.multipleChoice);
      setSearchByClickOnButton(
        !!widgetGenerator.settings.searchByClickOnButton,
      );
      setClickBlockColor(widgetGenerator.settings.clickBlockColor ?? "#4170FF");
      setCheckboxColor(widgetGenerator.settings.checkboxColor ?? "#4170FF");
      setIcon(widgetGenerator.settings.icon ?? "");
      setActiveSelect(widgetGenerator.settings.activeSelect ?? "#4170FF");
    }
  }, [widgetGenerator]);

  useEffect(() => {
    if (widgetGenerator?.mappings && storages?.content) {
      const mappedFilters: FilterBlock[] = widgetGenerator.mappings.map(
        (mapItem) => {
          const storageMeta = storages.content.find(
            (s) => s.id === mapItem.storageId,
          );

          if (
            mapItem.storageId &&
            storageMeta?.databaseId &&
            !storageDbByStorageId[mapItem.storageId]
          ) {
            getCurrentStorageDbRequest(
              mapItem.storageId,
              storageMeta.databaseId,
            ).then((db) => {
              if (mapItem.storageId) {
                setStorageDbByStorageId((prev) => ({
                  ...prev,
                  [mapItem.storageId as string]: db,
                }));
              }
            });
          }

          return {
            storage: mapItem.storageId
              ? {
                  value: mapItem.storageId,
                  label: storageMeta?.name ?? "Unknown",
                }
              : undefined,
            table: mapItem.tableName
              ? { value: mapItem.tableName, label: mapItem.tableName }
              : undefined,
            column: mapItem.columnName
              ? { value: mapItem.columnName, label: mapItem.columnName }
              : undefined,
          };
        },
      );

      setFilters(mappedFilters);
    }
  }, [widgetGenerator, storages]);

  const props = {
    headerColor,
    setHeaderColor,
    backgroundColor,
    setBackgroundColor,
    sliderColor,
    setSliderColor,
    fontStyle,
    setFontStyle,
    fontItalic,
    setFontItalic,
    fontUnderline,
    setFontUnderline,
    fontColor,
    setFontColor,
    fontSize,
    setFontSize,
    showHeader,
    setShowHeader,
    showAll,
    setShowAll,
    multipleChoice,
    setMultipleChoice,
    searchByClickOnButton,
    setSearchByClickOnButton,
    activeType,
    openModal,
    handleCloseModal: () => setOpenModal(false),
    clickBlockColor,
    setClickBlockColor,
    checkboxColor,
    setCheckboxColor,
    icon,
    setIcon,
    activeSelect,
    setActiveSelect,
  };

  const close = () => store.dispatch(appActions.clearModalContent());

  const handleAddFilter = () =>
    setFilters([
      ...filters,
      { storage: undefined, table: undefined, column: undefined },
    ]);

  const handleRemoveFilter = (index: number) =>
    setFilters((prev) => prev.filter((_, i) => i !== index));

  const handleChangeStorage = async (index: number, value: OptionType) => {
    const updated = [...filters];
    updated[index].storage = value;
    updated[index].table = undefined;
    updated[index].column = undefined;
    setFilters(updated);

    const storageMeta = storages?.content.find((s) => s.id === value.value);
    if (!storageMeta?.databaseId) return;

    if (!storageDbByStorageId[value.value]) {
      const db = await getCurrentStorageDbRequest(
        value.value,
        storageMeta.databaseId,
      );
      setStorageDbByStorageId((prev) => ({ ...prev, [value.value]: db }));
    }
  };

  const handleChangeTable = (index: number, value: OptionType) => {
    const updated = [...filters];
    updated[index].table = value;
    updated[index].column = undefined;
    setFilters(updated);
  };

  const handleChangeColumn = (index: number, value: OptionType) => {
    const updated = [...filters];
    updated[index].column = value;
    setFilters(updated);
  };

  const isColliding = (a: DashboardWidget, b: DashboardWidget, padding = 5) => {
    return !(
      a.x + a.w + padding <= b.x ||
      a.x >= b.x + b.w + padding ||
      a.y + a.h + padding <= b.y ||
      a.y >= b.y + b.h + padding
    );
  };

  const findFreePosition = async (
    widgetTemplateId: string,
    step = 20,
    padding = 5,
  ): Promise<DashboardWidget | null> => {
    const widgetTemplate = await getWidgetTemplateById(widgetTemplateId);
    if (!dashboardRect) return null;

    const widgetWidth = widgetTemplate.preferredWidth ?? 200;
    const widgetHeight = widgetTemplate.preferredHeight ?? 200;

    const maxX = dashboardRect.width;
    const maxY = dashboardRect.height;

    for (let y = 0; y + widgetHeight + padding <= maxY; y += step) {
      for (let x = 0; x + widgetWidth + padding <= maxX; x += step) {
        const candidate: DashboardWidget = {
          id: widgetTemplate.id,
          x,
          y,
          w: widgetWidth,
          h: widgetHeight,
          widgetTemplateId: widgetTemplate.id,
          type: "INFO_BLOCK" as WidgetType,
          preferredWidth: widgetWidth,
          preferredHeight: widgetHeight,
          name: widgetTemplate.name,
          sourceId: "",
          widgetId: "",
          htmlRootUrl: widgetTemplate.htmlRootUrl,
        };

        const collides = widgets.some((w) =>
          isColliding(candidate, w, padding),
        );

        if (!collides) {
          return candidate;
        }
      }
    }

    return null;
  };

  const handleSave = async () => {
    const transformedFilters: WidgetGeneratorMapping[] = filters
      .filter(
        (filter) =>
          filter.storage?.value && filter.table?.value && filter.column?.value,
      )
      .map((filter) => ({
        storageId: filter.storage!.value,
        tableName: filter.table!.value,
        columnName: filter.column!.value,
      }));

    const commonSettings = {
      headerColor,
      backgroundColor,
      showHeader,
      fontStyle,
      fontItalic,
      fontUnderline,
      fontColor,
      fontSize,
    };

    const typeSpecificSettings: Record<string, Record<string, any>> = {
      Slider: { sliderColor },
      Buttons: { clickBlockColor, showAll, multipleChoice },
      Checkbox: { checkboxColor },
      Date: { icon, searchByClickOnButton },
      Select: { activeSelect, multipleChoice },
      Input: { icon, searchByClickOnButton },
    };

    const settings = {
      ...commonSettings,
      ...(typeSpecificSettings[activeType] || {}),
    };

    if (widgetGeneratorId) {
      store.dispatch(
        updateWidgetGeneratorAction(
          widgetGeneratorId,
          activeType.toUpperCase(),
          name,
          transformedFilters,
          settings,
        ),
      );
    } else if (dashboard?.id) {
      const result = await store.dispatch(
        createWidgetGeneratorAction({
          dashboardId: dashboard.id,
          type: activeType.toUpperCase(),
          name,
          mappings: transformedFilters,
          settings,
        }),
      );

      if (createWidgetGeneratorAction.fulfilled.match(result)) {
        const newGenerator = result.payload;
        const newWidget = await findFreePosition(newGenerator.widgetTemplateId);
        if (newWidget) {
          const content = await createWidgetDraftRequest(
            tempDashboard?.draftId,
            newWidget.widgetTemplateId,
            newWidget.name,
            newWidget.x,
            newWidget.y,
            newWidget.preferredWidth,
            newWidget?.preferredHeight,
            "",
            "",
          );

          const widget: DashboardWidget = {
            id: crypto.randomUUID(),
            type: "INFO_BLOCK", // обязательно привести к WidgetType
            preferredWidth: content.preferredWidth || content.width,
            preferredHeight: content.preferredHeight || content.height,
            name: content.name,
            widgetTemplateId: content.widgetTemplateId,
            sourceId: content.draftId,
            x: content.x,
            y: content.y,
            w: content.width,
            h: content.height,
            htmlRootUrl: content.htmlRootUrl,
          };

          store.dispatch(dashboardActions.addWidget(widget));
        }
      }
    }
  };

  return (
    <div
      className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full"
      style={{ width: "644px", maxHeight: "100vh", overflowY: "auto" }}
    >
      <div className="flex justify-between items-center mb-6">
        <div className="font-medium">Type of Filter Dashboards</div>
        <Button onClick={close} size="sm" icon={CrossIcon} />
      </div>

      <Stack
        direction="column"
        gap="10px"
        alignItems="start"
        width="100%"
        paddingBottom="15px"
      >
        <TypographyMontserrat600 fontSize="16px">Name</TypographyMontserrat600>
        <CustomInput
          title=""
          value={name}
          handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setName(e.target.value)
          }
          error={false}
          placeholder="Enter name"
        />
      </Stack>

      <TypographyMontserrat600 fontSize="16px">
        Filter Type
      </TypographyMontserrat600>

      <Stack
        direction="column"
        justifyContent="center"
        alignItems="center"
        gap="18px"
        width="100%"
        marginTop="11px"
      >
        {filters.map((filter, index) => {
          const currentDb = filter.storage
            ? storageDbByStorageId[filter.storage.value]
            : undefined;

          const tableOptions: OptionType[] =
            currentDb?.tables.map((t: any) => ({
              label: t.name,
              value: t.name,
            })) ?? [];

          const currentTable = currentDb?.tables.find(
            (t: any) => t.name === filter.table?.value,
          );

          const typeFilters: Record<string, string[] | null> = {
            Buttons: [
              "TEXT",
              "REAL",
              "EXTERNAL_SELECT",
              "SELECT",
              "INTEGER",
              "RATING",
              "PROGRESS",
              "NUMBER",
            ],
            Slider: ["NUMBER", "RATING", "PROGRESS", "DATE"],
            Checkbox: [
              "TEXT",
              "EXTERNAL_SELECT",
              "Directory",
              "SELECT",
              "RATING",
              "PROGRESS",
            ],
            Date: ["DATE"],
            Select: [
              "TEXT",
              "REAL",
              "EXTERNAL_SELECT",
              "SELECT",
              "RATING",
              "PROGRESS",
              "INTEGER",
              "NUMBER",
            ],
            Input: null,
          };

          const allowedTypes = typeFilters[activeType];
          const columnOptions: OptionType[] =
            currentTable?.columns
              ?.filter(
                (col: any) =>
                  col.nullable &&
                  (!allowedTypes || allowedTypes.includes(col.type)),
              )
              .map((col: any) => ({
                label: col.name,
                value: col.name,
              })) ?? [];

          return (
            <Stack
              key={index}
              direction="row"
              gap="29px"
              sx={{
                background: "#FFFFFF26",
                borderRadius: "6px",
                width: "100%",
                padding: "12px 11px 7px 12px",
              }}
            >
              <Stack direction="column" gap="10px" width="100%">
                <Select
                  activeOption={filter.storage}
                  onChange={(value) => handleChangeStorage(index, value)}
                  placeholder="storage_name"
                  options={storageNames}
                />
                <Select
                  activeOption={filter.table}
                  onChange={(value) => handleChangeTable(index, value)}
                  placeholder="table_name"
                  options={tableOptions}
                />
                <Select
                  activeOption={filter.column}
                  onChange={(value) => handleChangeColumn(index, value)}
                  placeholder="column_name"
                  options={columnOptions}
                />
              </Stack>
              {index === filters.length - 1 && filters.length > 1 && (
                <Button
                  size="sm"
                  icon={CrossIcon}
                  onClick={() => handleRemoveFilter(index)}
                />
              )}
            </Stack>
          );
        })}

        <BigLightBlueButton sx={{ height: "30px" }} onClick={handleAddFilter}>
          +
        </BigLightBlueButton>

        <Stack direction="column" gap="5px" alignItems="start" width="100%">
          <TypographyMontserrat600>Filter Type</TypographyMontserrat600>
          <Stack
            direction="column"
            alignItems="start"
            gap="17px"
            paddingLeft="12px"
          >
            {types.map((type, index) => (
              <Stack key={index} direction="row" gap="21px" alignItems="center">
                <CustomCheckbox
                  activeCheckbox={type === activeType}
                  method={() => setActiveType(type)}
                />
                <TypographyMontserrat500 fontSize="16px" color="white">
                  {type}
                </TypographyMontserrat500>
                {type === activeType && (
                  <Button
                    onClick={() => setOpenModal(true)}
                    size="sm"
                    icon={SettingIcon}
                  />
                )}
              </Stack>
            ))}
          </Stack>
        </Stack>
        <Stack direction="column" gap="9px" alignItems="start" width="100%">
          <TypographyMontserrat500 fontSize="14px" color="white">
            OR/AND
          </TypographyMontserrat500>
          <Stack direction="column" alignItems="start" paddingLeft="20px">
            <Switch />
          </Stack>
        </Stack>

        <Stack direction="row" justifyContent="end" gap="14px" width="100%">
          <BigGreyButton>Back</BigGreyButton>
          <BigLightBlueButton onClick={handleSave}>Save</BigLightBlueButton>
        </Stack>
      </Stack>

      <TypeModal props={props} />
    </div>
  );
};

export default TypeOfFilterDashboardsModal;
