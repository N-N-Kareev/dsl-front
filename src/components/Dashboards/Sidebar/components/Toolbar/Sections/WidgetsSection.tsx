import React, { useMemo, useState } from "react";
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
import { useRouter, useSearchParams } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";

export const WidgetsSection: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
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

  const onDragStart = (widget: IStorage) => {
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
      <div className="flex flex-col gap-6 pt-6 pb-6 pr-2">
        <h3 className="text-center font-semibold text-xs">Widgets</h3>
        <div className="flex items-center gap-1 justify-end">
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
      </div>
      <div className="flex flex-col gap-1" style={{ marginRight: 0 }}>
        {groups?.length
          ? groups.map((group, index) => {
              return (
                <Group
                  size={"md"}
                  isFullWidth
                  key={index}
                  label={group || "No name"}
                >
                  <div
                    className={classNames(
                      isOrderList
                        ? "flex flex-col items-start gap-1"
                        : "grid grid-cols-3 gap-1",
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
                            className="flex items-center gap-1 w-full justify-start"
                            style={{
                              backgroundColor: isOrderList ? "#10161C80" : "",
                              borderRadius: "10px",
                            }}
                            onDragStart={() => onDragStart(widget)}
                            onDragEnd={onDragEnd}
                            onClick={() => {
                              router.push(
                                sanitizePath(
                                  `/edit_widget?widgetTemplateId=${widget.id}&departmentId=${department}`,
                                ),
                              );
                            }}
                          >
                            <Button
                              key={widget.id}
                              draggable
                              active={widget.id === widgetActive?.id}
                              // onDragStart={() => onDragStart(widget)}
                              // onDragEnd={onDragEnd}
                              color="dark"
                              icon={!widget.logoUrl ? WidgetIcon : undefined}
                              url={widget.logoUrl}
                              size="md"
                              tooltip={isOrderGrid ? widget.name : undefined}
                              noPadding={false}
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
