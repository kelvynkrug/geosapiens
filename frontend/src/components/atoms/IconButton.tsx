import { IconButton as MuiIconButton, IconButtonProps as MuiIconButtonProps, Tooltip } from '@mui/material';

export interface IconButtonProps extends MuiIconButtonProps {
  tooltip?: string;
}

export default function IconButton({ tooltip, children, ...props }: IconButtonProps) {
  const button = <MuiIconButton {...props}>{children}</MuiIconButton>;

  if (tooltip) {
    return (
      <Tooltip title={tooltip} arrow>
        {button}
      </Tooltip>
    );
  }

  return button;
}
