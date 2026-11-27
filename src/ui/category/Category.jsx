import React from "react";

import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import ArrowForwardOutlined from "@mui/icons-material/ArrowForwardOutlined";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const categoryImages = {
  3: "/images/products/iphone-15-pro.jpg",
  5: "/images/products/iphone-16-pro-max.jpg",
  6: "/images/products/hp-pavillion.jpg",
  7: "/images/products/macbook-air.jpg",
};

const categoryNames = {
  3: {
    en: "Smartphones",
    ar: "الهواتف الذكية",
  },
  5: {
    en: "Premium Phones",
    ar: "الهواتف المميزة",
  },
  6: {
    en: "HP Laptops",
    ar: "لابتوبات HP",
  },
  7: {
    en: "MacBook",
    ar: "أجهزة ماك بوك",
  },
};

function getCategoryName(category, language) {
  const currentLanguage =
    language?.split("-")[0]?.toLowerCase() || "en";

  const customName = categoryNames[category.id];

  if (customName) {
    return customName[currentLanguage] || customName.en;
  }

  const possibleNames = [
    category.name,
    category.title,
    category.categoryName,
    category.label,
    category.nameAr,
    category.nameEn,
  ];

  for (const value of possibleNames) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }

    if (value && typeof value === "object") {
      const translatedName =
        value[currentLanguage] ||
        value.en ||
        value.ar;

      if (
        typeof translatedName === "string" &&
        translatedName.trim()
      ) {
        return translatedName.trim();
      }
    }
  }

  return `Category ${category.id}`;
}

export default function Category({ category }) {
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  if (!category) return null;

  const categoryName = getCategoryName(
    category,
    i18n.language
  );

  const categoryImage =
    categoryImages[category.id] ||
    "/images/categories/accessories.jpg";

  const isArabic = i18n.language?.startsWith("ar");

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        backgroundColor: "#191919",
        border: "1px solid #292929",
        borderRadius: 2,
        overflow: "hidden",
        transition: "all 0.3s ease",

        "&:hover": {
          transform: "translateY(-7px)",
          borderColor: "#d4af37",
          boxShadow: "0 12px 30px rgba(212,175,55,0.12)",
        },
      }}
    >
      <CardActionArea
        onClick={() =>
          navigate(`/categories/${category.id}`)
        }
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
        }}
      >
        <Box
          sx={{
            height: 230,
            width: "100%",
            backgroundColor: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
            boxSizing: "border-box",
          }}
        >
          <Box
            component="img"
            src={categoryImage}
            alt={categoryName}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "/images/categories/accessories.jpg";
            }}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Box>

        <CardContent
          sx={{
            width: "100%",
            boxSizing: "border-box",
            textAlign: "center",
            py: 3,
            px: 2,
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#fff",
              fontSize: 19,
              fontWeight: 700,
              mb: 2,
            }}
          >
            {categoryName}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              color: "#d4af37",
            }}
          >
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              {isArabic
                ? "استكشف القسم"
                : "EXPLORE CATEGORY"}
            </Typography>

            <ArrowForwardOutlined
              sx={{
                fontSize: 18,
                transform: isArabic
                  ? "rotate(180deg)"
                  : "none",
              }}
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}