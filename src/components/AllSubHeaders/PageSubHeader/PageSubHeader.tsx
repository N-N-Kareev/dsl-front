"use client";

import { IconButton, Stack } from "@mui/material";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { FilterModal } from "../../AllModals/FilterModal/FilterModal";
import { PlusIcon } from "@/public/icons/Plus.icon";
import { useRouter } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { GroupData } from "@/src/store/counter/groupSlice";
import { store } from "@/src/store/store";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";

const PageSubHeader = ({
  pageName,
  filter,
  setFilter,
  customPadding,
  createUrl,
  groups,
}: {
  pageName: string;
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  customPadding?: string;
  createUrl?: string;
  groups: GroupData;
}) => {
  const router = useRouter();

  return (
    <Stack
      flexDirection={"row"}
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
        padding: customPadding ? customPadding : "42px 40px 43px 40px",
      }}
    >
      <TypographyMontserrat500
        sx={{
          fontSize: "32px",
        }}
      >
        {pageName}
      </TypographyMontserrat500>
      <Stack
        flexDirection={"row"}
        sx={{
          justifyContent: "center",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <FilterModal groups={groups} filter={filter} setFilter={setFilter} />
        <IconButton
          onClick={() => {
            if (createUrl) {
              store.dispatch(dashboardActions.clearTempDashboard());
              router.push(sanitizePath(createUrl));
            }
          }}
          disableTouchRipple={true}
          sx={{
            width: "44px",
            height: "44px",
            justifyContent: "content",
            alignItems: "center",
            borderRadius: "4px",

            backgroundColor: "#3D3AB8",
            "&:hover": {
              backgroundColor: "#4441CC",
            },
            "&:active": {
              backgroundColor: "#504DE3",
            },
          }}
        >
          <PlusIcon />
        </IconButton>
      </Stack>
    </Stack>
  );
};

export default PageSubHeader;
