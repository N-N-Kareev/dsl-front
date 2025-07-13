// "use client";

// import { CloseIcon, PlusIcon } from "@/assets/icons";
// import {
//   BigLightBlueButton,
//   TypographyMontserrat500,
//   TypographyMontserrat600,
// } from "@/src/styles/muiStyledGlobal";
// import { Switch } from "@mui/material";
// import { Box, Stack } from "@mui/system";
// import React, { useState } from "react";
// import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
// import {
//   IWidgetMappingFilter,
//   IWidgetMappings,
// } from "@/src/models/IWidgetTemplate";
// import { Select } from "../../../UI/Select/Select";
// import FilterByParameter from "./FilterByParameter";
// import FilterByValue from "./FilterByValue";
// import FilterByIndex from "./FilterByIndex";
// import { store } from "@/src/store/store";
// import { updateWidgetDraftMappingAction } from "@/src/store/actions/updateWidgetDraftMappingAction";
// import { v4 as uuidv4 } from "uuid";

// const WidgetFilterTabTable = ({
//   widgetDraftId,
//   widgetMapping,
// }: {
//   widgetDraftId: string | undefined;
//   widgetMapping: IWidgetMappings | null;
// }) => {
//   const [filterConjunctionType, setFilterConjunctionType] = useState<boolean>(
//     widgetMapping?.mappings[0].filterConjunctionType &&
//       widgetMapping?.mappings[0].filterConjunctionType === "OR"
//       ? true
//       : false,
//   );
//   const [filterLastOnly, setFilterLastOnly] = useState(
//     widgetMapping?.mappings[0].filterLastOnly
//       ? widgetMapping?.mappings[0].filterLastOnly
//       : false,
//   );

//   const [filterMapping, setFilterMapping] = useState<IWidgetMappingFilter[]>(
//     widgetMapping?.mappings[0] && widgetMapping?.mappings[0].filters.length > 0
//       ? widgetMapping?.mappings[0].filters
//       : [
//           {
//             draftId: uuidv4(),
//             type: "BY_PARAMETER",
//             dashboardParameterDraftId: "",
//           },
//           {
//             draftId: uuidv4(),
//             type: "BY_VALUE",
//             compareType: "",
//             value: "",
//           },
//           {
//             draftId: uuidv4(),
//             type: "BY_INDEX",
//             compareType: "",
//             value: "",
//           },
//         ],
//   );

//   console.log("filterMapping", filterMapping);

//   const onFilterConjunctionType = () => {
//     setFilterConjunctionType(!filterConjunctionType);
//   };

//   const filters = [
//     { label: "BY_PARAMETER", value: "BY_PARAMETER" },
//     { label: "BY_VALUE", value: "BY_VALUE" },
//     { label: "BY_INDEX", value: "BY_INDEX" },
//   ];

//   const [activeFilter, setActiveFilter] = useState(filters[0]);

//   const onFilterChange = (option: any) => {
//     setActiveFilter(option);
//   };

//   const onFilterParameterChange = (dashboardParameterDraftId: string) => {
//     setFilterMapping([
//       ...filterMapping,
//       {
//         type: "BY_PARAMETER",
//         dashboardParameterDraftId,
//       },
//     ]);
//   };

//   const onFilterValueChange = (compareType: string, value: string) => {
//     setFilterMapping([
//       ...filterMapping,
//       {
//         type: "BY_VALUE",
//         compareType: compareType,
//         value: value,
//       },
//     ]);
//   };

//   const onFilterIndexChange = (compareType: string, value: string) => {
//     setFilterMapping([
//       ...filterMapping,
//       {
//         type: "BY_INDEX",
//         compareType: compareType,
//         value: value,
//       },
//     ]);
//   };

//   console.log(filterConjunctionType);

//   console.log("widgetMapping", widgetMapping);

//   console.log("filterMapping", filterMapping);

//   const addFilter = (type: string) => {
//     if (type === "BY_PARAMETER") {
//       setFilterMapping((prev) => [
//         ...prev,
//         {
//           draftId: uuidv4(),
//           type: "BY_PARAMETER",
//           dashboardParameterDraftId: "",
//         },
//       ]);
//     } else if (type === "BY_VALUE") {
//       setFilterMapping((prev) => [
//         ...prev,
//         {
//           draftId: uuidv4(),
//           type: "BY_VALUE",
//           compareType: "",
//           value: "",
//         },
//       ]);
//     } else {
//       setFilterMapping((prev) => [
//         ...prev,
//         {
//           draftId: uuidv4(),
//           type: "BY_INDEX",
//           compareType: "",
//           value: "",
//         },
//       ]);
//     }
//   };

//   return (
//     <div className="flex flex-col bg-dsl-dark">
//       <Stack gap="23px" direction="column" padding="18px 30px 43px 30px">
//         <Stack gap="23px" direction="column">
//           <Stack
//             justifyContent="space-between"
//             direction="row"
//             alignItems="center"
//           >
//             <TypographyMontserrat600 fontSize={14}>
//               AND/OR
//             </TypographyMontserrat600>
//             <Switch
//               value={filterConjunctionType}
//               onChange={onFilterConjunctionType}
//             />
//           </Stack>
//           {filterConjunctionType ? (
//             <Stack gap="23px" direction="column">
//               <Select
//                 onChange={onFilterChange}
//                 options={filters}
//                 activeOption={activeFilter}
//                 size="sm"
//               />
//               {activeFilter.label === "BY_PARAMETER" && (
//                 <FilterByParameter
//                   onFilterParameterChange={onFilterParameterChange}
//                 />
//               )}
//               {activeFilter.label === "BY_VALUE" && (
//                 <FilterByValue onFilterValueChange={onFilterValueChange} />
//               )}
//               {activeFilter.label === "BY_INDEX" && (
//                 <FilterByIndex onFilterIndexChange={onFilterIndexChange} />
//               )}
//             </Stack>
//           ) : (
//             <Stack gap="23px" direction="column">
//               {/* {filterMapping.map((item, index) => {
//                 // if (item.type === "BY_PARAMETER") {
//                 //   const items = filterMapping.filter(
//                 //     (el) => el.type === "BY_PARAMETER",
//                 //   );
//                 //   return (
//                 //     <Stack key={index} gap="23px" direction="column">
//                 //       {items.map((el, i) => (
//                 //         <Stack key={i} gap="23px" direction="column">
//                 //           <FilterByParameter
//                 //             onFilterParameterChange={onFilterParameterChange}
//                 //           />
//                 //           <Stack
//                 //             justifyContent="center"
//                 //             direction="row"
//                 //             alignItems="center"
//                 //           >
//                 //             <LightBlueIconButton
//                 //               sx={{ width: "140px", height: "30px" }}
//                 //               onClick={() => {
//                 //                 setFilterMapping([
//                 //                   ...filterMapping,
//                 //                   {
//                 //                     id: uuidv4(),
//                 //                     type: "BY_PARAMETER",
//                 //                     dashboardParameterDraftId: "",
//                 //                   },
//                 //                 ]);
//                 //               }}
//                 //             >
//                 //               <PlusIcon color="rgba(255, 255, 255, 1)" />
//                 //             </LightBlueIconButton>
//                 //           </Stack>
//                 //         </Stack>
//                 //       ))}
//                 //     </Stack>
//                 //   );
//                 // } else if (item.type === "BY_VALUE") {
//                 //   const items = filterMapping.filter(
//                 //     (el) => el.type === "BY_VALUE",
//                 //   );
//                 //   return (
//                 //     <Stack key={index} gap="23px" direction="column">
//                 //       {items.map((el, i) => (
//                 //         <Stack key={i} gap="23px" direction="column">
//                 //           <FilterByValue
//                 //             onFilterValueChange={onFilterValueChange}
//                 //           />
//                 //           <Stack
//                 //             justifyContent="center"
//                 //             direction="row"
//                 //             alignItems="center"
//                 //           >
//                 //             <LightBlueIconButton
//                 //               sx={{ width: "140px", height: "30px" }}
//                 //               onClick={() => {
//                 //                 setFilterMapping([
//                 //                   ...filterMapping,
//                 //                   {
//                 //                     id: uuidv4(),
//                 //                     type: "BY_VALUE",
//                 //                     compareType: "",
//                 //                     value: "",
//                 //                   },
//                 //                 ]);
//                 //               }}
//                 //             >
//                 //               <PlusIcon color="rgba(255, 255, 255, 1)" />
//                 //             </LightBlueIconButton>
//                 //           </Stack>
//                 //         </Stack>
//                 //       ))}
//                 //     </Stack>
//                 //   );
//                 // } else if (item.type === "BY_INDEX") {
//                 //   const items = filterMapping.filter(
//                 //     (el) => el.type === "BY_INDEX",
//                 //   );
//                 //   return (
//                 //     <Stack key={index} gap="23px" direction="column">
//                 //       {items.map((el, i) => (
//                 //         <Stack key={i} gap="23px" direction="column">
//                 //           <FilterByIndex
//                 //             onFilterIndexChange={onFilterIndexChange}
//                 //           />
//                 //           <Stack
//                 //             justifyContent="center"
//                 //             direction="row"
//                 //             alignItems="center"
//                 //           >
//                 //             <LightBlueIconButton
//                 //               sx={{ width: "140px", height: "30px" }}
//                 //               onClick={() => {
//                 //                 setFilterMapping([
//                 //                   ...filterMapping,
//                 //                   {
//                 //                     id: uuidv4(),
//                 //                     type: "BY_INDEX",
//                 //                     compareType: "",
//                 //                     value: "",
//                 //                   },
//                 //                 ]);
//                 //               }}
//                 //             >
//                 //               <PlusIcon color="rgba(255, 255, 255, 1)" />
//                 //             </LightBlueIconButton>
//                 //           </Stack>
//                 //         </Stack>
//                 //       ))}
//                 //     </Stack>
//                 //   );
//                 // }

//               })} */}
//               {filterMapping.map((item, index) => (
//                 <Stack key={index} gap="23px" direction="column">
//                   {item.type === "BY_PARAMETER" && (
//                     <FilterByParameter
//                       onFilterParameterChange={onFilterParameterChange}
//                     />
//                   )}
//                   {item.type === "BY_VALUE" && (
//                     <FilterByValue onFilterValueChange={onFilterValueChange} />
//                   )}
//                   {item.type === "BY_INDEX" && (
//                     <FilterByIndex onFilterIndexChange={onFilterIndexChange} />
//                   )}
//                   <Stack
//                     justifyContent="center"
//                     direction="row"
//                     alignItems="center"
//                   >
//                     <LightBlueIconButton
//                       sx={{ width: "140px", height: "30px" }}
//                       onClick={() => addFilter(item.type)}
//                     >
//                       <PlusIcon color="rgba(255, 255, 255, 1)" />
//                     </LightBlueIconButton>
//                   </Stack>
//                 </Stack>
//               ))}
//             </Stack>
//           )}
//           <Stack
//             justifyContent="space-between"
//             direction="row"
//             alignItems="center"
//           >
//             <TypographyMontserrat600 fontSize={14}>
//               Get Last
//             </TypographyMontserrat600>
//             <Switch value={filterLastOnly} onChange={() => setFilterLastOnly} />
//           </Stack>
//           <Stack
//             direction="row"
//             justifyContent="end"
//             alignItems="center"
//             gap="8px"
//           >
//             <BigLightBlueButton>
//               <TypographyMontserrat500 fontSize="16px">
//                 RUN
//               </TypographyMontserrat500>
//             </BigLightBlueButton>
//             <BigLightBlueButton
//               onClick={() =>
//                 store.dispatch(
//                   updateWidgetDraftMappingAction(
//                     widgetMapping?.mappings[0].storageId,
//                     widgetMapping?.mappings[0].tableName,
//                     widgetMapping?.mappings[0].columnName,
//                     widgetDraftId,
//                     widgetMapping?.mappings[0].draftId,
//                     filterConjunctionType,
//                     filterLastOnly,
//                     filterMapping
//                       .filter((item) => item.compareType)
//                       .map((item) => {
//                         if (item.type === "BY_PARAMETER") {
//                           return {
//                             type: item.type,
//                             dashboardParameterDraftId:
//                               item.dashboardParameterDraftId,
//                           };
//                         } else if (item.type === "BY_VALUE") {
//                           return {
//                             type: item.type,
//                             compareType: item.compareType,
//                             value: item.value,
//                           };
//                         } else {
//                           return {
//                             type: item.type,
//                             compareType: item.compareType,
//                             value: item.value,
//                           };
//                         }
//                       }),
//                   ),
//                 )
//               }
//             >
//               <TypographyMontserrat500 fontSize="16px">
//                 SAVE
//               </TypographyMontserrat500>
//             </BigLightBlueButton>
//           </Stack>
//         </Stack>
//       </Stack>
//     </div>
//   );
// };

// export default WidgetFilterTabTable;

"use client";

import { CloseIcon, PlusIcon } from "@/assets/icons";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Switch } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useState } from "react";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { IWidgetMappings } from "@/src/models/IWidgetTemplate";
import { Select } from "../../../UI/Select/Select";
import FilterByParameter from "./FilterByParameter";
import FilterByValue from "./FilterByValue";
import FilterByIndex from "./FilterByIndex";
import { store } from "@/src/store/store";
import { updateWidgetDraftMappingAction } from "@/src/store/actions/updateWidgetDraftMappingAction";
import { v4 as uuidv4 } from "uuid";

const WidgetFilterTabTable = ({
  widgetDraftId,
  widgetMapping,
}: {
  widgetDraftId: string | undefined;
  widgetMapping: IWidgetMappings | null;
}) => {
  const [filterConjunctionType, setFilterConjunctionType] = useState<boolean>(
    widgetMapping?.mappings[0].filterConjunctionType &&
      widgetMapping?.mappings[0].filterConjunctionType === "OR"
      ? true
      : false,
  );
  const [filterLastOnly, setFilterLastOnly] = useState(
    widgetMapping?.mappings[0].filterLastOnly
      ? widgetMapping?.mappings[0].filterLastOnly
      : false,
  );

  const [filterMapping, setFilterMapping] = useState<any>(
    widgetMapping?.mappings[0]
      ? widgetMapping?.mappings[0].filters.map((item: any, index: number) => ({
          ...item,
        }))
      : [],
  );

  console.log("filterMapping", filterMapping);

  const onFilterConjunctionType = () => {
    setFilterConjunctionType(!filterConjunctionType);
  };

  const filters = [
    { label: "BY_PARAMETER", value: "BY_PARAMETER" },
    { label: "BY_VALUE", value: "BY_VALUE" },
    { label: "BY_INDEX", value: "BY_INDEX" },
  ];

  const [activeFilter, setActiveFilter] = useState(filters[0]);

  const onFilterChange = (option: any) => {
    setActiveFilter(option);
  };

  const onFilterParameterChange = (
    dashboardParameterDraftId: string,
    draftId: string,
  ) => {
    setFilterMapping((prev: any) => {
      // Удаляем старую запись для текущего draftId (селекта)
      const filtered = prev.filter((fm: any) => fm.draftId !== draftId);

      // Добавляем новую запись
      return [
        ...filtered,
        {
          draftId,
          type: "BY_PARAMETER",
          dashboardParameterDraftId,
        },
      ];
    });
  };

  const onFilterValueChange = (compareType: string, value: string) => {
    setFilterMapping([
      ...filterMapping,
      {
        // draftId: widgetMapping?.mappings[0].draftId,
        type: "BY_VALUE",
        compareType: compareType,
        value: value,
      },
    ]);
  };

  const onFilterIndexChange = (compareType: string, value: string) => {
    setFilterMapping([
      ...filterMapping,
      {
        // draftId: widgetMapping?.mappings[0].draftId,
        type: "BY_INDEX",
        compareType: compareType,
        value: value,
      },
    ]);
  };

  console.log(filterConjunctionType);

  console.log("widgetMapping", widgetMapping);

  console.log("filterMapping", filterMapping);

  return (
    <div className="flex flex-col bg-dsl-dark">
      <Stack gap="23px" direction="column" padding="18px 30px 43px 30px">
        <Stack gap="23px" direction="column">
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              AND/OR
            </TypographyMontserrat600>
            <Switch
              value={filterConjunctionType}
              onChange={onFilterConjunctionType}
            />
          </Stack>
          {filterConjunctionType ? (
            <Stack gap="23px" direction="column">
              <Select
                onChange={onFilterChange}
                options={filters}
                activeOption={activeFilter}
                size="sm"
              />
              {activeFilter.label === "BY_PARAMETER" && (
                <FilterByParameter
                  onFilterParameterChange={onFilterParameterChange}
                />
              )}
              {activeFilter.label === "BY_VALUE" && (
                <FilterByValue onFilterValueChange={onFilterValueChange} />
              )}
              {activeFilter.label === "BY_INDEX" && (
                <FilterByIndex onFilterIndexChange={onFilterIndexChange} />
              )}
            </Stack>
          ) : (
            <Stack gap="23px" direction="column">
              <FilterByParameter
                onFilterParameterChange={onFilterParameterChange}
              />
              <Stack
                justifyContent="center"
                direction="row"
                alignItems="center"
              >
                <LightBlueIconButton sx={{ width: "140px", height: "30px" }}>
                  <PlusIcon color="rgba(255, 255, 255, 1)" />
                </LightBlueIconButton>
              </Stack>
              <FilterByValue onFilterValueChange={onFilterValueChange} />
              <Stack
                justifyContent="center"
                direction="row"
                alignItems="center"
              >
                <LightBlueIconButton sx={{ width: "140px", height: "30px" }}>
                  <PlusIcon color="rgba(255, 255, 255, 1)" />
                </LightBlueIconButton>
              </Stack>
              <FilterByIndex onFilterIndexChange={onFilterIndexChange} />
              <Stack
                justifyContent="center"
                direction="row"
                alignItems="center"
              >
                <LightBlueIconButton sx={{ width: "140px", height: "30px" }}>
                  <PlusIcon color="rgba(255, 255, 255, 1)" />
                </LightBlueIconButton>
              </Stack>
            </Stack>
          )}
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              Get Last
            </TypographyMontserrat600>
            <Switch value={filterLastOnly} onChange={() => setFilterLastOnly} />
          </Stack>
          <Stack
            direction="row"
            justifyContent="end"
            alignItems="center"
            gap="8px"
          >
            <BigLightBlueButton>
              <TypographyMontserrat500 fontSize="16px">
                RUN
              </TypographyMontserrat500>
            </BigLightBlueButton>
            <BigLightBlueButton
              onClick={() =>
                store.dispatch(
                  updateWidgetDraftMappingAction(
                    widgetMapping?.mappings[0].storageId,
                    widgetMapping?.mappings[0].tableName,
                    widgetMapping?.mappings[0].columnName,
                    widgetDraftId,
                    widgetMapping?.mappings[0].draftId,
                    filterConjunctionType,
                    filterLastOnly,
                    filterMapping,
                  ),
                )
              }
            >
              <TypographyMontserrat500 fontSize="16px">
                SAVE
              </TypographyMontserrat500>
            </BigLightBlueButton>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
};

export default WidgetFilterTabTable;
