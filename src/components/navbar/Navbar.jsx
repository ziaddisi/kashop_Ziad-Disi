import { useState } from "react";

import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  Divider,
  Tooltip,
} from "@mui/material";

import {
  Menu as MenuIcon,
  ShoppingCartOutlined,
  Brightness4Outlined,
  Brightness7Outlined,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import useCart from "../../hooks/useCart";
import useAuthStore from "../../store/useAuthStore";
import useThemeStore from "../../hooks/useThemeStore";

import i18n from "../../i18next";

export default function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  // Authentication
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  // Cart
  const { data } = useCart();
  const cartCount = data?.items?.length || 0;

  // Theme
  const mode = useThemeStore((state) => state.mode);
  const toggleMode = useThemeStore((state) => state.toggleMode);

  const isDark = mode === "dark";

  // Colors
  const gold = "#D4AF37";
  const goldHover = "#B8962E";

  const background = isDark ? "#151515" : "#FFFFFF";
  const textColor = isDark ? "#FFFFFF" : "#222222";
  const borderColor = isDark ? "#333333" : "#EEEEEE";

  // Mobile Menu
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Language
  const changeLanguage = () => {
    const newLanguage = i18n.language === "ar" ? "en" : "ar";

    i18n.changeLanguage(newLanguage);
  };

  // Logout
  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate("/login");
  };

  // Navigation Button Style
  const navButtonStyle = {
    color: textColor,
    fontWeight: 600,
    fontSize: 14,
    textTransform: "none",
    px: 1.5,
    py: 1,
    minWidth: "auto",
    position: "relative",
    whiteSpace: "nowrap",

    "&:hover": {
      color: goldHover,
      backgroundColor: "transparent",
    },

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 3,
      left: "50%",
      width: 0,
      height: "2px",
      backgroundColor: gold,
      transition: "0.3s",
      transform: "translateX(-50%)",
    },

    "&:hover::after": {
      width: "65%",
    },
  };

  // Gold Button Style
  const goldButtonStyle = {
    backgroundColor: gold,
    color: "#111111",
    fontWeight: "bold",
    textTransform: "none",
    px: 2.5,
    py: 1,

    "&:hover": {
      backgroundColor: goldHover,
    },
  };

  // Mobile Menu Item
  const mobileMenuStyle = {
    py: 1.5,
    px: 2.5,
    color: textColor,
    "&:hover": {
      backgroundColor: isDark ? "#292929" : "#F5F5F5",
      color: goldHover,
    },
  };

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: background,
          color: textColor,
          borderBottom: `1px solid ${borderColor}`,
          zIndex: 1100,
          transition: "background-color 0.3s ease",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1450,
            width: "100%",
            mx: "auto",
            px: { xs: 2, sm: 3, md: 4 },
            minHeight: { xs: 64, md: 76 },
            gap: 1,
          }}
        >
          {/* ================= LOGO ================= */}

          <Typography
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: textColor,
              fontWeight: 900,
              fontSize: { xs: 23, md: 28 },
              letterSpacing: 0.5,
              whiteSpace: "nowrap",
              mr: { xs: 0, lg: 3 },
              transition: "0.3s",

              "&:hover": {
                opacity: 0.85,
              },
            }}
          >
            Ka
            <Box
              component="span"
              sx={{
                color: gold,
              }}
            >
              Shop
            </Box>
          </Typography>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <Button
              component={Link}
              to="/"
              sx={navButtonStyle}
            >
              {t("Home")}
            </Button>

            <Button
              component={Link}
              to="/products"
              sx={navButtonStyle}
            >
              {t("Products")}
            </Button>

            <Button
              component={Link}
              to="/categories"
              sx={navButtonStyle}
            >
              {t("Categories")}
            </Button>

            {/* Cart */}

            <Button
              component={Link}
              to="/cart"
              sx={navButtonStyle}
              startIcon={
                <Badge
                  badgeContent={cartCount}
                  color="warning"
                  max={99}
                  sx={{
                    "& .MuiBadge-badge": {
                      fontWeight: "bold",
                    },
                  }}
                >
                  <ShoppingCartOutlined />
                </Badge>
              }
            >
              {t("Cart")}
            </Button>

            {/* Profile */}

            <Button
              component={Link}
              to="/profile"
              sx={{
                ...navButtonStyle,
                px: 1.5,
              }}
            >
              {t("Profile")}
            </Button>
          </Box>

          {/* ================= DESKTOP CONTROLS ================= */}

          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              gap: 1,
            }}
          >
            {/* Language */}

            <Button
              onClick={changeLanguage}
              sx={{
                color: textColor,
                fontWeight: "bold",
                minWidth: 40,
                "&:hover": {
                  color: gold,
                  backgroundColor: "transparent",
                },
              }}
            >
              {i18n.language === "ar" ? "EN" : "AR"}
            </Button>

            {/* Theme Toggle */}

            <Tooltip
              title={isDark ? "Light Mode" : "Dark Mode"}
            >
              <IconButton
                onClick={toggleMode}
                aria-label="Toggle theme"
                sx={{
                  color: textColor,
                  "&:hover": {
                    color: gold,
                    backgroundColor: isDark
                      ? "#292929"
                      : "#F5F5F5",
                  },
                }}
              >
                {isDark ? (
                  <Brightness7Outlined />
                ) : (
                  <Brightness4Outlined />
                )}
              </IconButton>
            </Tooltip>

            {/* Authentication */}

            {!token ? (
              <>
                <Button
                  component={Link}
                  to="/login"
                  sx={{
                    color: textColor,
                    fontWeight: "bold",
                    textTransform: "none",
                    "&:hover": {
                      color: gold,
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {t("Login")}
                </Button>

                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  sx={goldButtonStyle}
                >
                  {t("Register")}
                </Button>
              </>
            ) : (
              <Button
                onClick={handleLogout}
                variant="contained"
                sx={goldButtonStyle}
              >
                {t("Logout")}
              </Button>
            )}
          </Box>

          {/* ================= MOBILE MENU BUTTON ================= */}

          <IconButton
            onClick={handleMenuOpen}
            aria-label="Open navigation menu"
            sx={{
              display: { xs: "flex", lg: "none" },
              ml: "auto",
              color: textColor,
              borderRadius: 2,

              "&:hover": {
                backgroundColor: isDark
                  ? "#292929"
                  : "#F5F5F5",
              },
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* ================= MOBILE MENU ================= */}

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            slotProps={{
              paper: {
                sx: {
                  minWidth: 230,
                  mt: 1.5,
                  borderRadius: 2,
                  backgroundColor: background,
                  color: textColor,
                  border: `1px solid ${borderColor}`,
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",

                  "& .MuiMenuItem-root": {
                    fontSize: 15,
                  },
                },
              },
            }}
          >
            <MenuItem
              component={Link}
              to="/"
              onClick={handleMenuClose}
              sx={mobileMenuStyle}
            >
              {t("Home")}
            </MenuItem>

            <MenuItem
              component={Link}
              to="/products"
              onClick={handleMenuClose}
              sx={mobileMenuStyle}
            >
              {t("Products")}
            </MenuItem>

            <MenuItem
              component={Link}
              to="/categories"
              onClick={handleMenuClose}
              sx={mobileMenuStyle}
            >
              {t("Categories")}
            </MenuItem>

            <MenuItem
              component={Link}
              to="/cart"
              onClick={handleMenuClose}
              sx={mobileMenuStyle}
            >
              <ShoppingCartOutlined sx={{ mr: 1 }} />
              {t("Cart")} ({cartCount})
            </MenuItem>

            <MenuItem
              component={Link}
              to="/profile"
              onClick={handleMenuClose}
              sx={mobileMenuStyle}
            >
              {t("Profile")}
            </MenuItem>

            <Divider
              sx={{
                borderColor: borderColor,
                my: 1,
              }}
            />

            {/* Language */}

            <MenuItem
              onClick={() => {
                changeLanguage();
                handleMenuClose();
              }}
              sx={mobileMenuStyle}
            >
              {i18n.language === "ar"
                ? "English"
                : "العربية"}
            </MenuItem>

            {/* Theme */}

            <MenuItem
              onClick={() => {
                toggleMode();
                handleMenuClose();
              }}
              sx={mobileMenuStyle}
            >
              {isDark ? (
                <Brightness7Outlined sx={{ mr: 1 }} />
              ) : (
                <Brightness4Outlined sx={{ mr: 1 }} />
              )}

              {isDark ? "Light Mode" : "Dark Mode"}
            </MenuItem>

            <Divider
              sx={{
                borderColor: borderColor,
                my: 1,
              }}
            />

            {/* Authentication */}

            {!token ? (
              <>
                <MenuItem
                  component={Link}
                  to="/login"
                  onClick={handleMenuClose}
                  sx={mobileMenuStyle}
                >
                  {t("Login")}
                </MenuItem>

                <MenuItem
                  component={Link}
                  to="/register"
                  onClick={handleMenuClose}
                  sx={mobileMenuStyle}
                >
                  {t("Register")}
                </MenuItem>
              </>
            ) : (
              <MenuItem
                onClick={handleLogout}
                sx={{
                  ...mobileMenuStyle,
                  color: "#D9534F",
                }}
              >
                {t("Logout")}
              </MenuItem>
            )}
          </Menu>
        </Toolbar>
      </AppBar>
    </Box>
  );
}