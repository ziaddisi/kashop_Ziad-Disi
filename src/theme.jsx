import { createTheme } from "@mui/material/styles";

const getTheme = (mode) => {
  const isDark = mode === "dark";

  return createTheme({
    spacing: 4,

    palette: {
      mode,

      primary: {
        main: "#d4af37",
        contrastText: "#111111",
      },

      secondary: {
        main: "#b8962e",
      },

      background: {
        default: isDark ? "#111111" : "#f5f5f5",
        paper: isDark ? "#191919" : "#ffffff",
      },

      text: {
        primary: isDark ? "#ffffff" : "#111111",
        secondary: isDark ? "#aaaaaa" : "#666666",
      },

      divider: isDark ? "#333333" : "#dddddd",
    },

    typography: {
      fontFamily: "Roboto, Arial, sans-serif",

      h1: {
        fontWeight: 800,
      },

      h2: {
        fontSize: "3rem",
        fontWeight: 800,
      },

      h3: {
        fontWeight: 700,
      },

      button: {
        fontWeight: 700,
        textTransform: "none",
      },
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 4,
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
    },
  });
};

export default getTheme;