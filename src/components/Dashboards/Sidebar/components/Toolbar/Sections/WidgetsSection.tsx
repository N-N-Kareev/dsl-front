import React, { useEffect, useMemo } from "react";
import { GridIcon, ListIcon, WidgetIcon } from "@/assets/icons";
import { useDispatch } from "react-redux";
import classNames from "classnames";
import "react-tooltip/dist/react-tooltip.css";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { departmentsAPI } from "@/src/store/api/departmentsAPI";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { appActions } from "@/src/store/slices/app.slice";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { Button } from "@/src/components/UI/Button/Button";
import { Group } from "@/src/components/Group/Group";
import { IStorage } from "@/src/models/IStorage";
import { TypographyMontserrat600 } from "@/src/styles/muiStyledGlobal";
import { getCodeFromWidgetTemplateFile } from "@/src/requests/getCodeFromWidgetTemplateFile";
import { useRouter, useSearchParams } from "next/navigation";
import { NameModal } from "@/src/components/Modal/DashboardsModal/NameModal";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { store } from "@/src/store/store";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { addDashboardFile } from "@/src/requests/addDashboardFile";

export const WidgetsSection: React.FC = () => {
  const dispatch = useDispatch();
  const { order, widget: widgetActive } = useAppSelector(
    (state) => state.common.toolbar,
  );
  const searchParams = useSearchParams();
  const department = searchParams.get("departmentId");

  const { data: departments } = departmentsAPI.useGetAllQuery();
  const { data: widgetTemplates } = widgetsAPI.useGetWidgetTemplatesQuery(
    { departmentId: department as string },
    { skip: !departments },
  );
  console.log("widgetTemplates", widgetTemplates);

  const [publish] = dashboardsAPI.usePublishDraftMutation();
  const [createDashboard, { isLoading: isLoadingCreate }] =
    dashboardsAPI.useCreateDraftMutation();
  const [createWidgetDraft] = dashboardsAPI.useCreateWidgetDraftMutation();
  const { tempDashboard, createdDashboard, widgets } = useAppSelector(
    (state) => state.dashboard,
  );
  const router = useRouter();

  const isOrderGrid = order === "grid";
  const isOrderList = order === "list";

  const onOrderChange = (order: "grid" | "list") => {
    dispatch(appActions.setToolbarOrder({ type: order }));
    if (order === "grid") {
      dispatch(appActions.closeToolbarSettings());
    }
  };

  const onWidgetClick = (widget: IStorage) => async () => {
    dispatch(appActions.openToolbarSettings(widget.id));

    const css = await getCodeFromWidgetTemplateFile(
      "8768cd4d-463e-41e1-a981-0236109da7c8",
    );

    console.log(css);

    dispatch(
      appActions.setToolbarOrder({
        type: "list",
        widget,
      }),
    );
  };

  const onSuccessCreateDashboard = async (data?: any) => {
    const res = await createDashboard({
      name: data?.name ?? createdDashboard?.name ?? "",
      departmentId: department!,
      columns: createdDashboard?.columns || 1,
      rows: createdDashboard?.rows || 1,
    }).unwrap();

    if (createdDashboard?.file) {
      await addDashboardFile(createdDashboard?.file, res.draftId, res.draftId);
    }

    for (const el of widgets) {
      await createWidgetDraft({
        ...el,
        draftId: res.draftId,
        height: el.h,
        width: el.w,
      }).unwrap();
    }

    await publish({
      draftId: res.draftId,
      name: data?.name ?? createdDashboard?.name ?? "",
      groupId: createdDashboard?.groupId,
      description: createdDashboard?.description,
      columns: res.columns,
      rows: res.rows,
    });

    router.push(
      sanitizePath(`/dashboards/${res.draftId}?departmentId=${department}`),
    );

    store.dispatch(
      openSnackBarAction(
        SnackType.success,
        "The dashboard has been created",
        true,
      ),
    );
  };

  const onDragStart = (widget: IStorage) => {
    if (!tempDashboard) {
      setTimeout(() => {
        dispatch(
          appActions.setModalContent(
            <NameModal onSuccess={onSuccessCreateDashboard} />,
          ),
        );
      }, 1000);
    } else {
      dispatch(
        dashboardActions.setDraggingWidgetTemplate({
          ...widget,
          widgetTemplateId: widget.id,
          preferredWidth: 200,
          preferredHeight: 200,
          widgetId: widget.id,
          type: "INFO_BLOCK",
        }),
      );
    }
  };

  const onDragEnd = () => {
    dispatch(dashboardActions.setDraggingWidgetTemplate(null));
  };

  // @ts-ignore
  const groups: string[] = useMemo(() => {
    return (
      widgetTemplates?.content
        ?.map((el) => el.groupName)
        .filter((item, i, ar) => ar.indexOf(item) === i) || []
    );
  }, [widgetTemplates]);

  return (
    <div
      className={classNames(
        { "border-b border-white": isOrderList },
        "flex flex-col gap-6 pt-6 pb-5",
      )}
    >
      {isOrderGrid ? (
        <h3 className="text-center font-semibold text-xs">Widgets</h3>
      ) : null}
      <div
        className={classNames(
          { "flex-col items-center": isOrderList },
          "flex gap-1 justify-center",
        )}
      >
        <div>
          <Button
            onClick={() => onOrderChange("grid")}
            fitContent
            size="sm"
            icon={GridIcon}
            color={isOrderGrid ? "primary" : "dark"}
          />
        </div>
        <div>
          <Button
            onClick={() => onOrderChange("list")}
            fitContent
            size="sm"
            icon={ListIcon}
            color={isOrderList ? "primary" : "dark"}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        {groups?.length
          ? groups.map((group) => {
              return (
                <Group
                  size={isOrderList ? "sm" : "md"}
                  isFullWidth={isOrderGrid}
                  key={group}
                  label={group ?? "No name"}
                >
                  <div
                    className={classNames(
                      { "flex-col items-center": isOrderList },
                      "flex flex-wrap justify-start gap-1",
                    )}
                  >
                    {!widgetTemplates?.content?.length ? (
                      <TypographyMontserrat600
                        sx={{
                          fontSize: "10px",
                        }}
                      >
                        You currently have no widgets
                      </TypographyMontserrat600>
                    ) : (
                      widgetTemplates?.content
                        .filter((el) => el.groupName === group)
                        .map((widget, i) => (
                          <div
                            key={i}
                            className={classNames(
                              "flex items-center gap-1 w-full justify-start basis-8",
                              {
                                "flex flex-row items-center": isOrderList,
                              },
                            )}
                          >
                            <Button
                              draggable
                              active={widget.id === widgetActive?.id}
                              onDragStart={() => onDragStart(widget)}
                              onDragEnd={onDragEnd}
                              onClick={onWidgetClick(widget)}
                              color="dark"
                              icon={!widget.logoUrl ? WidgetIcon : undefined}
                              url={widget.logoUrl}
                              size="sm"
                              tooltip={isOrderGrid ? widget.name : undefined}
                            />
                            {isOrderList ? (
                              <TypographyMontserrat600
                                sx={{
                                  fontSize: "12px",
                                  maxWidth: "100px",
                                  whiteSpace: "nowrap",
                                  textAlign: "left",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  display: "block",
                                  position: "relative",
                                  marginLeft: "5px",
                                  flexShrink: 0,
                                  "&:hover": {
                                    animation:
                                      widget.name.length > 10
                                        ? "marquee 5s linear infinite"
                                        : "none",
                                  },
                                }}
                              >
                                {widget.name}
                              </TypographyMontserrat600>
                            ) : null}
                          </div>
                        ))
                    )}
                  </div>
                </Group>
              );
            })
          : null}
      </div>
    </div>
  );
};
