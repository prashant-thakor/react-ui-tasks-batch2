import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#4CAF50" // Green
    },
    secondary: {
      main: "#FF5722" // Orange
    }
  },

  shape: {
    borderRadius: 12 // global border radius
  },

  typography: {
    fontFamily: "Poppins, sans-serif",
    h5: {
      fontWeight: 600
    }
  }
});

export default theme;