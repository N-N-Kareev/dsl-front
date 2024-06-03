import React, {useMemo} from 'react';
import {StyledBackdrop} from "@/public/style";
import {Box, Modal} from "@mui/material";
import {useAppSelector} from "@/src/hooks/typedAsyncThunk";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import {useDispatch} from "react-redux";
import classNames from "classnames";
import {HTMLWIdgetsTemplate} from "@/src/store/api/widgetsAPI";

const DashboardPopup = () => {

  const dispatch = useDispatch()

  const {
    popup,
    widgets
  } = useAppSelector((state) => state.dashboard);

  const handleCloseModal = () => dispatch(dashboardActions.setPopup(null))

  // @ts-ignore
  const widget: HTMLWIdgetsTemplate | undefined = useMemo(() => {
    return widgets.find(el => el.id === popup?.targetWidgetId)
  }, [widgets, popup])

  if (!popup) {
    return null
  }

  return (
    <Modal
      open={!!popup}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Box
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          height: popup.height,
          width: popup.width,
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        {
          widget ?
            <iframe
              src={widget?.htmlRootUrl ?? ''}
              style={{
                width: '100%',
                height: '100%',
              }}
            /> : null
        }
      </Box>
    </Modal>
  );
};

export default DashboardPopup;
