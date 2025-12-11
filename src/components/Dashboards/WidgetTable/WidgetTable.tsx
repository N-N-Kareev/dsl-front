import React, { useEffect, useState } from "react";
import { Box, Stack } from "@mui/system";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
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
import MenuWidgetTable from "./MenuWidgetTable";
import { EditConfigurationComponents } from "../../AllModals/WidgetConfigurationModal/ConfigurationComponents/EditConfigurationComponents";
import { publishWidgetTemplateDraft } from "@/src/requests/Mapping/publishWidgetTemplateDraft";
import { getWidgetMappigsAction } from "@/src/store/actions/getWidgetMappigsAction";
import StoragesInComponent from "./StoragesInComponent";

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
  const [actualMappingIdForSettings, setActualMappingIdForSettings] =
    useState("");

  const { widgetTemplateMappings, widgetMappings, targetWidget } =
    useAppSelector((state) => state.dashboard);

  useEffect(() => {
    if (targetWidget?.sourceId) {
      store.dispatch(getWidgetMappigsAction(targetWidget.sourceId));
    }
  }, [targetWidget]);

  const [isOpenAxis, setIsOpenAxis] = useState<string[]>([]);
  const [isOpenWidgetTemplateMapping, setIsOpenWidgetTemplateMapping] =
    useState<string[]>([]);
  const [isOpenStylisation, setIsOpenStylisation] = useState<
    string | undefined
  >();
  const [isOpenFilter, setIsOpenFilter] = useState<string | undefined>();
  const [widgetTemplateDraftId, setWidgetTemplateDraftId] = useState("");
  const [isOpenStoragesInComponent, setIsOpenStoragesInComponent] = useState<
    string | undefined
  >();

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

  const filteredWidgets = targetWidget ? [targetWidget] : [];

  useEffect(() => {
    const container = document.querySelector(".widget-table-container");
    if (container) {
      const rect = container.getBoundingClientRect();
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
        minWidth: "600px",
        overflowX: "auto",
        position: "relative",
      }}
    >
      {filteredWidgets.map((filteredWidget, index) => {
        return (
          <Box
            key={index}
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <Box
              sx={{
                width: "100%",
                minWidth: "600px",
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
                    {filteredWidget.name}
                  </TypographyMontserrat600>
                </Box>

                <button
                  onClick={() => {
                    if (isOpenAxis.find((i) => i === filteredWidget.id)) {
                      setIsOpenAxis((prev) => [
                        ...prev.filter((i) => i !== filteredWidget.id),
                      ]);
                    } else {
                      setIsOpenAxis((prev) => [...prev, filteredWidget.id]);
                    }
                  }}
                  className={classNames({
                    "-rotate-90": isOpenAxis.find(
                      (i) => i !== filteredWidget.id,
                    ),
                  })}
                >
                  <ShevronDownIcon width={24} height={24} color="white" />
                </button>
              </Box>
              {isOpenAxis.find((i) => i === filteredWidget.id) &&
                widgetTemplateMappings && (
                  <Box>
                    {widgetTemplateMappings.map((widgetTemplateMapping, i) => {
                      const findWidgetMapping = widgetMappings?.mappings.find(
                        (mapping) =>
                          mapping.widgetTemplateMappingId ===
                          widgetTemplateMapping.sourceId,
                      );

                      const filterWidgetMappings =
                        widgetMappings?.mappings.filter(
                          (mapping) =>
                            mapping.widgetTemplateMappingId ===
                            widgetTemplateMapping.sourceId,
                        );
                      return (
                        <Box key={i}>
                          {!findWidgetMapping &&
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
                          {widgetMappings && findWidgetMapping && (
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
                              alignItems: "flex-start",
                            }}
                            onDragOver={(event) =>
                              handleDragOver(
                                widgetTemplateMapping.draftId,
                                event,
                              )
                            }
                            onDrop={(event) =>
                              handleDrop(
                                filteredWidget.sourceId,
                                event,
                                filteredWidget.widgetTemplateId,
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
                                backgroundColor: "rgba(61, 58, 184, 1)",
                                paddingLeft: "19px",
                                paddingRight: "11px",
                              }}
                            >
                              <TypographyMontserrat600
                                sx={{ fontSize: "16px" }}
                              >
                                {widgetTemplateMapping.name}
                                {(widgetTemplateMapping.required ||
                                  (widgetTemplateMapping.required &&
                                    widgetTemplateMapping.multiple &&
                                    filteredWidgets.indexOf(filteredWidget) ===
                                      0)) && (
                                  <span style={{ color: "red" }}>*</span>
                                )}
                              </TypographyMontserrat600>
                              <Box
                                sx={{
                                  display: "flex",
                                  gap: "13px",
                                }}
                              >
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
                                      (itm) => itm !== filteredWidget.id,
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
                              {/* )} */}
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
                                  Storages in Component
                                </TypographyMontserrat600>
                                <button
                                  onClick={() => {
                                    if (
                                      widgetTemplateMapping.draftId ===
                                      isOpenStoragesInComponent
                                    ) {
                                      setIsOpenStoragesInComponent("");
                                    } else {
                                      setIsOpenStoragesInComponent(
                                        widgetTemplateMapping.draftId,
                                      );
                                    }
                                  }}
                                  className={classNames({
                                    "-rotate-90":
                                      filteredWidget.id !==
                                      isOpenStoragesInComponent,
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
                                isOpenStoragesInComponent && (
                                <StoragesInComponent
                                  isRequired={widgetTemplateMapping.required}
                                  isMultiple={widgetTemplateMapping.multiple}
                                  widgetDraftId={filteredWidget.sourceId}
                                  widgetTemplateMappingId={
                                    widgetTemplateMapping.sourceId
                                  }
                                  filterWidgetMappings={filterWidgetMappings}
                                  actualMappingIdForSettings={
                                    actualMappingIdForSettings
                                  }
                                  setActualMappingIdForSettings={
                                    setActualMappingIdForSettings
                                  }
                                />
                              )}
                              {actualMappingIdForSettings &&
                                filterWidgetMappings?.find(
                                  (wdgt) =>
                                    wdgt.draftId === actualMappingIdForSettings,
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
                                        backgroundColor:
                                          "rgba(61, 58, 184, 0.52)",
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
                                          "-rotate-90":
                                            filteredWidget.id !==
                                            isOpenStylisation,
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
                                      isOpenStylisation && (
                                      <WidgetTabTable
                                        widgetDraftId={String(
                                          filteredWidget.sourceId,
                                        )}
                                        widgetMappingDraftId={
                                          actualMappingIdForSettings
                                        }
                                      />
                                    )}
                                    <Stack
                                      direction="row"
                                      alignItems="center"
                                      justifyContent="space-between"
                                      sx={{
                                        height: 40,
                                        width: "100%",
                                        pl: "19px",
                                        pr: "11px",
                                        backgroundColor:
                                          "rgba(61, 58, 184, 0.52)",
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
                                          "-rotate-90":
                                            filteredWidget.id !== isOpenFilter,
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
                                      isOpenFilter && (
                                      <WidgetFilterTabTable
                                        widgetDraftId={filteredWidget.sourceId}
                                        widgetMapping={widgetMappings}
                                        // filterWidgetMappingId={
                                        //   findWidgetMapping?.draftId
                                        // }
                                        actualMappingIdForSettings={
                                          actualMappingIdForSettings
                                        }
                                      />
                                    )}
                                  </>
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
                              widgetTemplateId={filteredWidget.widgetTemplateId}
                              setOpenEditConfigurationComponents={
                                setOpenEditConfigurationComponents
                              }
                              widgetMappingDraftId={findWidgetMapping?.draftId}
                              setWidgetTemplateDraftId={
                                setWidgetTemplateDraftId
                              }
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
                                  filteredWidget.widgetTemplateId,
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
        );
      })}
      <WidgetMappingsModal
        open={isWidgetMappingsOpen}
        widgetDraftId={widgetDraftId}
        onClose={() => setWidgetMappingsOpen(false)}
      />
    </Box>
  );
};

export default WidgetTable;
