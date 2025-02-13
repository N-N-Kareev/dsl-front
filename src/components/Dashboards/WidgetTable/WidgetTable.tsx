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
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";
import { Popover } from "@mui/material";
import WidgetMappingsModal from "./WidgetMappingsModal";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { IStorageTemp } from "@/src/models/IStorage";
import { store } from "@/src/store/store";
import { createWidgetMappingActions } from "@/src/store/actions/createWidgetMappingActions";
import { getWidgetTemplateMappingsAction } from "@/src/store/actions/getWidgetTemplateMappingsAction";
import { deleteWidgetDraftMappingAction } from "@/src/store/actions/deleteWidgetMappingAction";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import StorageDataModal from "./StorageDataModal";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";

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

  const [isOpenAxis, setIsOpenAxis] = useState<string | undefined>();
  const [isOpenStylisation, setIsOpenStylisation] = useState<
    string | undefined
  >();
  const [isOpenFilter, setIsOpenFilter] = useState<string | undefined>();
  const [isRequired, setIsRequired] = useState<string>();
  const [isMultiple, setIsMultiple] = useState<string>();
  const [openStorageData, setOpenStorageData] = useState(false);
  const [deleteWidgetDraft] = dashboardsAPI.useDeleteWidgetDraftMutation();
  const [widgetDraftId, setWidgetDraftId] = useState<string>();

  const modalButtons = [
    {
      name: "View Values",
      method: () => setOpenStorageData(true),
    },
    {
      name: "Add Component",
      method: () => {},
    },
    {
      name: "Remove Values",
      method: () => {},
    },
    {
      name: "Remove Component",
      method: async () => {
        if (
          widgetTemplateMappings &&
          widgetDraftId &&
          !widgetTemplateMappings[0].required
        ) {
          store.dispatch(dashboardActions.removeWidget(widgetDraftId));
          await deleteWidgetDraft(widgetDraftId);
        }
      },
    },
  ];

  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isWidgetMappingsOpen, setWidgetMappingsOpen] = useState(false);
  const [storageId, setStorageId] = useState<string>();
  const [databaseId, setDatabaseId] = useState<string>();
  const [tableName, setTableName] = useState<string>();
  const [columnName, setColumnName] = useState<string>();

  const { widgets, widgetTemplateMappings, widgetMappings } = useAppSelector(
    (state) => state.dashboard,
  );

  console.log("widgets", widgets);
  console.log("widgetMappings", widgetMappings);
  console.log("widgetTemplateMappings", widgetTemplateMappings);
  console.log("draggingOverIndex", draggingOverIndex);

  useEffect(() => {
    store.dispatch(
      getWidgetTemplateMappingsAction(widgets[0].widgetTemplateId),
    );
  }, [widgets]);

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
  ) => {
    event.preventDefault();
    setDraggingOverIndex(undefined);

    if (currentStorage && index) {
      if (widgetTemplateMappings) {
        store.dispatch(
          createWidgetMappingActions(
            widgetTemplateMappings[0].id,
            draggedItem.index,
            currentStorage?.id,
            "default",
            draggedItem.name,
            index,
          ),
        );
      } else {
        await store.dispatch(getWidgetTemplateMappingsAction(widgetTemplateId));
        const updatedWidgetTemplateMappings =
          store.getState().dashboard.widgetTemplateMappings;

        if (updatedWidgetTemplateMappings) {
          store.dispatch(
            createWidgetMappingActions(
              updatedWidgetTemplateMappings[0].id,
              draggedItem.index,
              currentStorage?.id,
              "default",
              draggedItem.name,
              index,
            ),
          );
        }
      }
    }
  };

  const handleDragLeave = () => {
    setDraggingOverIndex(undefined);
  };

  return (
    <div className="flex flex-col gap-y-[4px] max-w-xl w-full">
      {widgets.map((axis, index) => (
        <Box
          key={index}
          sx={{
            width: "100%",
            border:
              draggingOverIndex === axis.sourceId && axis.sourceId
                ? "2px solid red"
                : "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
          onDragOver={(event) => handleDragOver(axis.sourceId, event)}
          onDrop={(event) =>
            handleDrop(axis.sourceId, event, axis.widgetTemplateId)
          }
          onDragLeave={handleDragLeave}
        >
          {!widgetMappings?.mappings.length &&
            widgetTemplateMappings &&
            widgetTemplateMappings[0].required && (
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
          {widgetMappings && widgetMappings?.mappings.length > 0 && (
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
          )}
          <Box
            sx={{
              width: "100%",
            }}
          >
            <Box
              sx={{
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                backgroundColor:
                  widgetTemplateMappings &&
                  widgetTemplateMappings[0].twoWayBinding
                    ? "rgba(250, 0, 14, 1)"
                    : "rgba(61, 58, 184, 1)",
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
                  {widgetTemplateMappings &&
                    (widgetTemplateMappings[0].required ||
                      (widgetTemplateMappings[0].required &&
                        widgetTemplateMappings[0].multiple &&
                        widgets.indexOf(axis) === 0)) && (
                      <span style={{ color: "red" }}>*</span>
                    )}
                </TypographyMontserrat600>
                {widgetMappings && widgetMappings.mappings.length > 0 && (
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
                      <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
                        {widgetMappings.mappings[0].columnName}
                      </TypographyMontserrat500>
                    </Box>

                    <LightBlueIconButton
                      sx={{ width: "30px", height: "30px" }}
                      onClick={() => {
                        console.log(
                          axis.sourceId,
                          widgetMappings.mappings[0].draftId,
                        );

                        store.dispatch(
                          deleteWidgetDraftMappingAction(
                            axis.sourceId,
                            widgetMappings.mappings[0].draftId,
                          ),
                        );
                      }}
                    >
                      <CrossIcon />
                    </LightBlueIconButton>
                  </Box>
                )}
              </Box>
              {widgetMappings &&
                widgetMappings.mappings.length > 0 &&
                widgetTemplateMappings &&
                !widgetTemplateMappings[0].twoWayBinding && (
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
                        if (
                          widgetTemplateMappings &&
                          widgetTemplateMappings[0].required
                        ) {
                          setIsRequired(axis.sourceId);
                        }
                        if (
                          widgetTemplateMappings &&
                          widgetTemplateMappings[0].multiple
                        ) {
                          setIsMultiple(axis.sourceId);
                        }
                        setOpenModal(true);
                        setStorageId(widgetMappings?.mappings[0].storageId);
                        setDatabaseId(widgetMappings?.mappings[0].databaseId);
                        setTableName(widgetMappings?.mappings[0].tableName);
                        setColumnName(widgetMappings?.mappings[0].columnName);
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
                        if (isOpenAxis === axis.id) {
                          setIsOpenAxis("");
                        } else {
                          setIsOpenAxis(axis.id);
                        }
                        setOpenMenu(!openMenu);
                      }}
                      className={classNames({
                        "-rotate-90": isOpenAxis !== axis.id,
                      })}
                    >
                      <ShevronDownIcon width={24} height={24} />
                    </button>
                  </Box>
                )}
            </Box>
            {axis.id === isOpenAxis && (
              <>
                <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
                  <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                    Stylization
                  </TypographyMontserrat600>
                  <button
                    onClick={() => {
                      if (axis.id === isOpenStylisation) {
                        setIsOpenStylisation("");
                      } else {
                        setIsOpenStylisation(axis.id);
                      }
                    }}
                    className={classNames({
                      "-rotate-90": axis.id !== isOpenStylisation,
                    })}
                  >
                    <ShevronDownIcon width={24} height={24} />
                  </button>
                </div>
                {axis.id === isOpenStylisation && <WidgetTabTable />}
                <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
                  <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                    Filter
                  </TypographyMontserrat600>
                  <button
                    onClick={() => {
                      if (axis.id === isOpenFilter) {
                        setIsOpenFilter("");
                      } else {
                        setIsOpenFilter(axis.id);
                      }
                    }}
                    className={classNames({
                      "-rotate-90": axis.id !== isOpenFilter,
                    })}
                  >
                    <ShevronDownIcon width={24} height={24} />
                  </button>
                </div>
                {axis.id === isOpenFilter && (
                  <WidgetFilterTabTable
                    widgetDraftId={axis.sourceId}
                    widgetMapping={widgetMappings}
                  />
                )}
              </>
            )}
          </Box>
        </Box>
      ))}
      <Popover
        open={openModal}
        anchorEl={anchorEl}
        onClose={(e) => setOpenModal(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          marginTop: "25px",
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{
            width: "286px",
            padding: "12px 6px",
            borderRadius: "10px",
            backgroundColor: "rgba(16, 22, 28)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          }}
        >
          {modalButtons.map((item, index) => {
            if (
              (item.name === "Remove Component" &&
                isRequired === widgetDraftId) ||
              (item.name === "Add Component" && isMultiple !== widgetDraftId)
            ) {
              return null;
            } else if (
              item.name === "Add Component" &&
              isMultiple === widgetDraftId
            ) {
              return (
                <ModalItemWorking
                  selected={false}
                  key={index}
                  onClick={() => item.method()}
                  sx={{
                    cursor: "pointer",
                    p: "10px 0px 10px 24px",
                    textTransform: "capitalize",
                  }}
                >
                  <TypographyMontserrat500
                    noWrap
                    sx={{ fontSize: "14px", lineHeight: 1 }}
                  >
                    {item.name}
                  </TypographyMontserrat500>
                </ModalItemWorking>
              );
            } else {
              return (
                <ModalItemWorking
                  selected={false}
                  key={index}
                  onClick={() => item.method()}
                  sx={{
                    cursor: "pointer",
                    p: "10px 0px 10px 24px",
                    textTransform: "capitalize",
                  }}
                >
                  <TypographyMontserrat500
                    noWrap
                    sx={{ fontSize: "14px", lineHeight: 1 }}
                  >
                    {item.name}
                  </TypographyMontserrat500>
                </ModalItemWorking>
              );
            }
          })}
        </Stack>
      </Popover>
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
    </div>
  );
};

export default WidgetTable;
