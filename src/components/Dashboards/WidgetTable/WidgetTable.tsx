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

  const [isOpenAxis, setIsOpenAxis] = useState<string | undefined>();
  const [isOpenWidgetTemplateMapping, setIsOpenWidgetTemplateMapping] =
    useState<string | undefined>();
  const [isOpenStylisation, setIsOpenStylisation] = useState<
    string | undefined
  >();
  const [isOpenFilter, setIsOpenFilter] = useState<string | undefined>();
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

  const { widgets, widgetTemplateMappings, widgetMappings } = useAppSelector(
    (state) => state.dashboard,
  );

  const [widgetTemplateDraftId, setWidgetTemplateDraftId] = useState("");

  useEffect(() => {
    store.dispatch(
      getWidgetTemplateMappingsAction(
        widgets[0].widgetTemplateId,
        setWidgetTemplateDraftId,
      ),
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

  return (
    <div className="flex flex-col gap-y-[4px] max-w-xl w-full">
      {widgets.map((axis, index) => (
        <Box
          key={index}
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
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
                </TypographyMontserrat600>
              </Box>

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
            {axis.id === isOpenAxis && widgetTemplateMappings && (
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
                          justifyContent="center"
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
                            draggingOverIndex === widgetTemplateMapping.draftId
                              ? "2px solid red"
                              : "none",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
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
                            backgroundColor: widgetTemplateMapping.twoWayBinding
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
                                widgets.indexOf(axis) === 0)) && (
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
                                  {/* {widgetMappings.mappings[0].columnName} */}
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
                                  setStorageId(filterWidgetMappings?.storageId);
                                  setDatabaseId(
                                    filterWidgetMappings?.databaseId,
                                  );
                                  setTableName(filterWidgetMappings?.tableName);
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
                                    isOpenWidgetTemplateMapping ===
                                    widgetTemplateMapping.draftId
                                  ) {
                                    setIsOpenWidgetTemplateMapping("");
                                  } else {
                                    setIsOpenWidgetTemplateMapping(
                                      widgetTemplateMapping.draftId,
                                    );
                                  }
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
                      </Box>
                      {widgetTemplateMapping.draftId ===
                        isOpenWidgetTemplateMapping && (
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
                            <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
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
                              <ShevronDownIcon width={24} height={24} />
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
                            <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                              Filter
                            </TypographyMontserrat600>
                            <button
                              onClick={() => {
                                if (
                                  widgetTemplateMapping.draftId === isOpenFilter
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
                              <ShevronDownIcon width={24} height={24} />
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
                  // }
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
    </div>
  );
};

export default WidgetTable;
