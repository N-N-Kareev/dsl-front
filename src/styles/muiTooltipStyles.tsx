import { Tooltip, TooltipProps, tooltipClasses } from '@mui/material';
import { styled } from '@mui/system';

export const CustomTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip
    {...props}
    classes={{ popper: className }}
  />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    fontSize: 12,
    minHeight: '20px',
    border: '0.5px solid  rgba(255, 255, 255, 0.15)',
    borderRadius: '0'
  }
}));
