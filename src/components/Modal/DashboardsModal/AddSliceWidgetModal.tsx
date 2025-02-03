"use client";

import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { Button } from "../../UI/Button/Button";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { PlusIcon } from "@/public/icons/Plus.icon";
import { Stack } from "@mui/system";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { Popover } from "@mui/material";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";
import { useRouter } from "next/navigation";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";

export const AddSliceWidgetModal = ({
  department,
}: {
  department: string | null;
}) => {
  const [popoverPosition, setPopoverPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [openPopoverIndex, setOpenPopoverIndex] = useState<number | null>(null);

  const router = useRouter();

  const handlePopoverOpen = (
    index: number,
    event: React.MouseEvent<HTMLElement>,
  ) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setPopoverPosition({ top: rect.bottom, left: rect.left });
    setOpenPopoverIndex(index);
  };
  const dispatch = useAppDispatch();

  const { widgets } = useAppSelector((state) => state.dashboard);

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  console.log(widgets);

  const popoverButtons = [
    {
      title: "Remove",
      method: (widgetTemplateId: string) => {
        dispatch(dashboardActions.removeWidget(widgetTemplateId));
      },
    },
    {
      title: "Open",
      method: (widgetTemplateId: string, departmentId?: string | null) => {
        close();
        router.push(
          sanitizePath(
            `/edit_widget?widgetTemplateId=${widgetTemplateId}&departmentId=${departmentId}`,
          ),
        );
      },
    },
  ];

  return (
    <div
      className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full"
      style={{ width: "602px" }}
    >
      <div className="flex justify-between items-center mb-6">
        <div className="font-medium">List of Slice Widgets</div>
        <div>
          <Button onClick={close} size="sm" icon={CrossIcon} />
        </div>
      </div>
      <Stack
        direction="column"
        gap="5px"
        sx={{
          marginBottom: "21px",
        }}
      >
        {widgets.map((widget, index) => (
          <Stack
            key={index}
            justifyContent="space-between"
            direction="row"
            sx={{
              width: "100%",
              height: "64px",
              padding: "17px 21px 17px 40px",
              backgroundColor: "rgba(16, 22, 28, 0.5)",
            }}
          >
            <TypographyMontserrat500
              sx={{
                fontSize: "16px",
                color: "rgba(65, 112, 255, 1)",
              }}
            >
              {widget.name}
            </TypographyMontserrat500>
            <LightBlueIconButton
              disableTouchRipple={true}
              onClick={(event: React.MouseEvent<HTMLElement>) => {
                handlePopoverOpen(index, event);
              }}
            >
              <TypographyMontserrat500
                sx={{ fontSize: "16px", color: "#D3D6E7" }}
              >
                ...
              </TypographyMontserrat500>
            </LightBlueIconButton>
            {openPopoverIndex === index && popoverPosition && (
              <Popover
                open={true}
                onClose={() => setOpenPopoverIndex(null)}
                PaperProps={{
                  sx: {
                    backgroundColor: "transparent",
                  },
                }}
                style={{
                  position: "absolute",
                  top: popoverPosition.top,
                  left: popoverPosition.left,
                  zIndex: 1000,
                }}
              >
                <Stack
                  flexDirection={"column"}
                  sx={{
                    width: "182px",
                    padding: "12px 6px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(16, 22, 28)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                  }}
                >
                  {popoverButtons.map((item, index) => (
                    <ModalItemWorking
                      selected={false}
                      key={index}
                      onClick={() => {
                        if (item.title === "Remove") {
                          item.method(widget.id);
                        } else {
                          item.method(widget.widgetTemplateId, department);
                        }
                      }}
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
                        {item.title}
                      </TypographyMontserrat500>
                    </ModalItemWorking>
                  ))}
                </Stack>
              </Popover>
            )}
          </Stack>
        ))}
      </Stack>
      <div className="flex justify-center gap-3">
        <div>
          <Button>
            <PlusIcon />
          </Button>
        </div>
      </div>
    </div>
  );
};
