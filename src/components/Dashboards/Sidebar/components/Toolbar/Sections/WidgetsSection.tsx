import React, { useEffect, useMemo, useState } from "react";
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
import { useSearchParams } from "next/navigation";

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

  const isOrderGrid = order === "grid";
  const isOrderList = order === "list";

  const [tooltip, setTooltip] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  const onOrderChange = (order: "grid" | "list") => {
    dispatch(appActions.setToolbarOrder({ type: order }));
    if (order === "grid") {
      dispatch(appActions.closeToolbarSettings());
    }
  };

  const onWidgetClick = (widget: IStorage) => async () => {
    dispatch(appActions.setToolbarIsOpen(false));
    dispatch(
      appActions.openToolbarSettings({
        widgetTemplateId: null,
        widgetId: widget.id,
      }),
    );

    const css = await getCodeFromWidgetTemplateFile(
      "8768cd4d-463e-41e1-a981-0236109da7c8",
    );

    // dispatch(
    //   appActions.setToolbarOrder({
    //     type: "list",
    //     widget,
    //   }),
    // );
  };

  const onDragStart = (widget: IStorage) => {
    console.log("widget Id::: drag-start", widget.id);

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
    <div className={classNames("flex flex-col gap-6 pt-6 pb-6")}>
      <h3
        className="text-center font-semibold text-xs"
        style={{ marginRight: isOrderGrid ? "13px" : "" }}
      >
        Widgets
      </h3>

      <div
        className={classNames("items-center flex gap-1 justify-end")}
        style={{ marginRight: isOrderGrid ? "14px" : "" }}
      >
        <div
        // style={{ marginRight: isOrderGrid ? "6px" : "" }}
        >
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
      <div
        className="flex flex-col gap-1"
        style={{ marginRight: isOrderGrid ? "14px" : "" }}
      >
        {groups?.length
          ? groups.map((group) => {
              return (
                <Group
                  size={"md"}
                  isFullWidth
                  key={group}
                  label={group || "No name"}
                >
                  <div
                    className={classNames(
                      {
                        "flex-col items-center ": isOrderList,
                        "grid grid-cols-3 gap-0.2": isOrderGrid,
                      },
                      "justify-start overflow-y-auto",
                    )}
                    style={{
                      maxHeight: "29vh",
                      overflowY: "auto",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                    }}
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
                            style={{
                              margin: "2px",
                              backgroundColor: isOrderList ? "#10161C80" : "",
                              borderRadius: "10px",
                              marginLeft: isOrderList ? "2px" : "8px",
                            }}
                          >
                            <Button
                              key={widget.id}
                              draggable
                              active={widget.id === widgetActive?.id}
                              onDragStart={() => onDragStart(widget)}
                              onDragEnd={onDragEnd}
                              onClick={onWidgetClick(widget)}
                              color="dark"
                              icon={!widget.logoUrl ? WidgetIcon : undefined}
                              url={widget.logoUrl}
                              size="md"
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
