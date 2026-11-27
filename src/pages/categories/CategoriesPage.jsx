import React from "react";

import {
  Box,
  Grid,
  Typography,
  Alert,
  Container,
  Breadcrumbs,
  Link,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import useCategories from "../../hooks/useCategories";
import Category from "../../ui/category/Category";
import Loader from "../../ui/loader/Loader";

export default function CategoriesPage() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useCategories(100);

  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const isArabic = i18n.language?.startsWith("ar");

  const categories = data?.response?.data || [];

  const uniqueCategories = categories.filter(
    (category, index, array) =>
      index ===
      array.findIndex(
        (item) => item.id === category.id
      )
  );

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          backgroundColor: "#111",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Loader />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          backgroundColor: "#111",
          pt: 5,
        }}
      >
        <Container maxWidth="lg">
          <Alert severity="error">
            {error?.message || "Failed to load categories."}
          </Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        backgroundColor: "#111",
        color: "#fff",
        py: { xs: 4, md: 7 },
      }}
    >
      <Container maxWidth="lg">

        {/* Breadcrumbs */}

        <Breadcrumbs
          separator="›"
          sx={{
            mb: 4,
            color: "#aaa",
            "& .MuiBreadcrumbs-separator": {
              color: "#d4af37",
            },
          }}
        >
          <Link
            component="button"
            underline="hover"
            onClick={() => navigate("/")}
            sx={{
              color: "#d4af37",
              fontSize: 14,
            }}
          >
            {t("Home")}
          </Link>

          <Typography
            sx={{
              color: "#fff",
              fontSize: 14,
            }}
          >
            {t("Categories")}
          </Typography>
        </Breadcrumbs>

        {/* Page Header */}

        <Box
          sx={{
            mb: 6,
            textAlign: isArabic ? "right" : "left",
          }}
        >
          <Typography
            sx={{
              color: "#d4af37",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 3,
              mb: 2,
            }}
          >
            KASHOP COLLECTION
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontSize: {
                xs: 38,
                sm: 48,
                md: 64,
              },
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            {isArabic
              ? "جميع الأقسام"
              : "All Categories"}
          </Typography>

          <Typography
            sx={{
              color: "#aaa",
              fontSize: 16,
              maxWidth: 650,
              lineHeight: 1.8,
            }}
          >
            {isArabic
              ? "اكتشف مجموعتنا من الأقسام واختر المنتجات التي تناسب احتياجاتك."
              : "Explore our categories and discover products that match your needs."}
          </Typography>
        </Box>

        {/* Categories */}

        {uniqueCategories.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 10,
              backgroundColor: "#191919",
              borderRadius: 2,
            }}
          >
            <Typography
              sx={{
                color: "#aaa",
                fontSize: 18,
              }}
            >
              {isArabic
                ? "لا توجد أقسام متاحة حالياً."
                : "No categories available."}
            </Typography>
          </Box>
        ) : (
          <Grid
            container
            spacing={{ xs: 2, sm: 3, md: 3 }}
          >
            {uniqueCategories.map((category) => (
              <Grid
                key={category.id}
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                  lg: 3,
                }}
              >
                <Category category={category} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Categories Count */}

        {uniqueCategories.length > 0 && (
          <Box
            sx={{
              mt: 6,
              pt: 3,
              borderTop: "1px solid #292929",
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: "#999",
                fontSize: 14,
              }}
            >
              {isArabic
                ? `عدد الأقسام: ${uniqueCategories.length}`
                : `Showing ${uniqueCategories.length} categories`}
            </Typography>
          </Box>
        )}

      </Container>
    </Box>
  );
}