import React, { forwardRef } from 'react';
import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

const Header = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  (props, ref) => {
    return (
      <AppBar
        id="appheader"
        position="fixed"
        sx={{
          zIndex: 9,
        }}
        ref={ref}
      >
        <Toolbar>
          {/* <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton> */}
          <Typography variant="h6" noWrap>
            AC Doctor Admin
          </Typography>
        </Toolbar>
      </AppBar>
    );
  }
);

export default Header;
