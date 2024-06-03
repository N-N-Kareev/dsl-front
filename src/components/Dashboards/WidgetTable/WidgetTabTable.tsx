import React from 'react';
import {CssSection} from "@/src/components/Dashboards/Sidebar/components/Settings/Sections/CssSection";
import {Button, IconButton, Stack} from "@mui/material";
import {PlusIcon} from "@/public/icons/Plus.icon";
import {CloseIcon} from "@/assets/icons";
import {TypographyMontserrat500} from "@/src/styles/muiStyledGlobal";

const WidgetTabTable = () => {
  return (
    <div className="flex flex-col bg-dsl-dark pl-[7px] py-[20px] pr-[15px]">
      <Stack gap="4px" direction="row" marginBottom="20px">
        <Button
          sx={{
            width: '93px',
            height: '34px',
            borderRadius: '6px',
            backgroundColor: '#4170FF',
            textTransform: 'initial'
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Values
          </TypographyMontserrat500>
        </Button>
        <IconButton
          disableTouchRipple={true}
          sx={{
            width: '34px',
            height: '34px',
            borderRadius: '6px',
            backgroundColor: '#4170FF',
            '&:hover': {
              backgroundColor: '#4170FF'
            },
            '&:active': {
              backgroundColor: '#4170FF'
            }
          }}
        >
          <CloseIcon color="white" />
        </IconButton>
        <IconButton
          disableTouchRipple={true}
          sx={{
            width: '34px',
            height: '34px',
            borderRadius: '6px',
            backgroundColor: '#3D3AB8',
            '&:hover': {
              backgroundColor: '#4170FF'
            },
            '&:active': {
              backgroundColor: '#4170FF'
            }
          }}
        >
          <PlusIcon />
        </IconButton>
      </Stack>
      <CssSection widget/>
    </div>
  );
};

export default WidgetTabTable;
