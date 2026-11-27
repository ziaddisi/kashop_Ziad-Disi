import React, { useEffect, useMemo, useState } from "react";

import { RouterProvider } from "react-router-dom";
import router from "./routes";

import "./i18next.jsx";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { useTranslation } from "react-i18next";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import useThemeStore from "./hooks/useThemeStore.jsx";
import getTheme from "./theme.jsx";

export default function App() {
  const { i18n } = useTranslation();

  const mode = useThemeStore((state) => state.mode);

  const theme = useMemo(() => getTheme(mode), [mode]);

  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    const dir = i18n.language?.startsWith("ar") ? "rtl" : "ltr";

    document.documentElement.dir = dir;
  }, [i18n.language]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}