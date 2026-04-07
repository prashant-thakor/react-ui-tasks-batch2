import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Box from "@mui/material/Box";

function Header() {
  return (
    <AppBar position="static">
      <Toolbar>

        {/* Mobile Menu Icon */}
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          sx={{ display: { xs: "block", md: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          MyCompany
        </Typography>

        {/* Navigation (Hidden on Mobile) */}
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <Button color="inherit">Home</Button>
          <Button color="inherit">About</Button>
          <Button color="inherit">Contact</Button>
        </Box>

        {/* Login Button */}
        <Button color="inherit">Login</Button>

      </Toolbar>
    </AppBar>
  );
}

export default Header;