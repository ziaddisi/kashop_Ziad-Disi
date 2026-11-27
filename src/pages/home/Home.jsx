// React
import React from "react";

// React Router
import { Link } from "react-router-dom";

// Material UI
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Container,
  useTheme,
} from "@mui/material";

// Icons
import {
  ShoppingBagOutlined,
  LocalShippingOutlined,
  VerifiedOutlined,
  SupportAgentOutlined,
  ArrowForward,
} from "@mui/icons-material";

// Static Products
import staticProducts from "../../data/staticProducts";

function Home() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  // ألوان الثيم
  const gold = "#D4AF37";
  const goldHover = "#B8962E";

  const background = theme.palette.background.default;
  const paper = theme.palette.background.paper;
  const textPrimary = theme.palette.text.primary;
  const textSecondary = theme.palette.text.secondary;
  const border = theme.palette.divider;

  // المنتجات المميزة - منتجات ثابتة للعرض فقط
  const featuredProducts = staticProducts.slice(0, 4);

  // أقسام المتجر
  const categories = [
    {
      name: "Smartphones",
      image: "/images/products/samsung-s25-ultra.jpg",
    },
    {
      name: "Laptops",
      image: "/images/products/macbook-air.jpg",
    },
    {
      name: "Gaming",
      image: "/images/products/playstation 5 pro.jpg",
    },
    {
      name: "Televisions",
      image: "/images/products/samsung-tv.jpg",
    },
  ];

  // مميزات المتجر
  const features = [
    {
      title: "Quality Products",
      description: "We offer carefully selected technology products.",
      icon: <VerifiedOutlined sx={{ fontSize: 38 }} />,
    },
    {
      title: "Fast Delivery",
      description: "Enjoy convenient and reliable delivery.",
      icon: <LocalShippingOutlined sx={{ fontSize: 38 }} />,
    },
    {
      title: "Customer Support",
      description: "Our team is ready to help you.",
      icon: <SupportAgentOutlined sx={{ fontSize: 38 }} />,
    },
    {
      title: "Easy Shopping",
      description: "Discover your favorite technology products.",
      icon: <ShoppingBagOutlined sx={{ fontSize: 38 }} />,
    },
  ];

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        backgroundColor: background,
        color: textPrimary,
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
     {/* ================= HERO SECTION ================= */}

<Box
  sx={{
    backgroundColor: "#111111",
    color: "#ffffff",
    minHeight: { xs: 650, md: 750 },
    py: { xs: 6, md: 9 },
    display: "flex",
    alignItems: "center",
    textAlign: "center",
    overflow: "hidden",
  }}
>
  <Container maxWidth="lg">

    {/* Hero Text */}

    <Typography
      sx={{
        color: "#D4AF37",
        letterSpacing: 4,
        fontSize: 14,
        fontWeight: "bold",
        mb: 2,
      }}
    >
      WELCOME TO KASHOP
    </Typography>

    <Typography
      component="h1"
      sx={{
        fontWeight: 800,
        fontSize: {
          xs: 34,
          sm: 45,
          md: 58,
        },
        lineHeight: 1.2,
        mb: 2,
      }}
    >
      Discover The{" "}
      <Box component="span" sx={{ color: "#D4AF37" }}>
        Future
      </Box>{" "}
      Of Technology
    </Typography>

    <Typography
      sx={{
        color: "#BBBBBB",
        fontSize: { xs: 14, md: 17 },
        lineHeight: 1.8,
        maxWidth: 600,
        mx: "auto",
        mb: 3,
      }}
    >
      Explore our collection of modern electronics,
      smartphones, laptops and gaming devices.
    </Typography>

    {/* Hero Image - Center */}

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        my: { xs: 2, md: 3 },
      }}
    >
      <Box
        component="img"
        src="/images/iphone-hero.png"
        alt="iPhone 16 Pro Max"
        sx={{
          display: "block",
          width: "100%",
          maxWidth: { xs: 300, sm: 380, md: 480 },
          height: { xs: 280, sm: 360, md: 420 },
          objectFit: "contain",
          filter: "drop-shadow(0 15px 35px rgba(212,175,55,0.15))",
        }}
      />
    </Box>

    {/* Hero Buttons */}

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      <Button
        component={Link}
        to="/products"
        variant="contained"
        sx={{
          backgroundColor: "#D4AF37",
          color: "#111111",
          px: 4,
          py: 1.5,
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: "#B8962E",
          },
        }}
      >
        SHOP NOW
      </Button>

      <Button
        component={Link}
        to="/categories"
        variant="outlined"
        sx={{
          color: "#ffffff",
          borderColor: "#777777",
          px: 4,
          py: 1.5,
          fontWeight: "bold",
          "&:hover": {
            borderColor: "#D4AF37",
            color: "#D4AF37",
          },
        }}
      >
        LEARN MORE
      </Button>
    </Box>

  </Container>
</Box>
      {/* ================= FEATURED PRODUCTS ================= */}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        {/* Section Heading */}

        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            sx={{
              color: goldHover,
              fontWeight: "bold",
              letterSpacing: 3,
              fontSize: 13,
            }}
          >
            OUR COLLECTION
          </Typography>

          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              color: textPrimary,
              mt: 1,
              fontSize: { xs: 28, md: 38 },
            }}
          >
            Featured Products
          </Typography>

          <Typography
            sx={{
              color: textSecondary,
              mt: 2,
            }}
          >
            Discover some of our favorite technology products.
          </Typography>
        </Box>

        {/* Products Grid */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
          {featuredProducts.map((product) => (
            <Card
              key={product.id}
              elevation={0}
              sx={{
                minWidth: 0,
                borderRadius: 2,
                overflow: "hidden",
                border: `1px solid ${border}`,
                backgroundColor: paper,
                transition: "0.3s",
                "&:hover": {
                  boxShadow: isDark
                    ? "0 8px 25px rgba(0,0,0,0.5)"
                    : "0 8px 25px rgba(0,0,0,0.10)",
                  transform: "translateY(-5px)",
                },
              }}
            >
              {/* Product Image */}

              <Box
                sx={{
                  height: 210,
                  backgroundColor: paper,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 2,
                }}
              >
                <Box
                  component="img"
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>

              {/* Product Information */}

              <CardContent sx={{ textAlign: "center" }}>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: textPrimary,
                    minHeight: 48,
                  }}
                >
                  {product.name}
                </Typography>

                <Typography
                  sx={{
                    color: goldHover,
                    fontWeight: "bold",
                    fontSize: 20,
                    my: 2,
                  }}
                >
                  ${product.price}
                </Typography>

                <Button
                  component={Link}
                  to="/products"
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: textPrimary,
                    borderColor: gold,
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: gold,
                      borderColor: gold,
                      color: "#111111",
                    },
                  }}
                >
                  VIEW SHOP
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* View All Products */}

        <Box sx={{ textAlign: "center", mt: 5 }}>
          <Button
            component={Link}
            to="/products"
            variant="contained"
            sx={{
              backgroundColor: gold,
              color: "#111111",
              px: 5,
              py: 1.5,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: goldHover,
              },
            }}
          >
            VIEW ALL PRODUCTS
          </Button>
        </Box>
      </Container>

      {/* ================= CATEGORIES ================= */}

      <Box
        sx={{
          backgroundColor: paper,
          py: { xs: 6, md: 9 },
          transition: "background-color 0.3s ease",
        }}
      >
        <Container maxWidth="lg">
          {/* Section Heading */}

          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography
              sx={{
                color: goldHover,
                fontWeight: "bold",
                letterSpacing: 3,
                fontSize: 13,
              }}
            >
              EXPLORE OUR STORE
            </Typography>

            <Typography
              component="h2"
              sx={{
                fontWeight: 800,
                mt: 1,
                fontSize: { xs: 28, md: 38 },
                color: textPrimary,
              }}
            >
              Shop By Category
            </Typography>
          </Box>

          {/* Categories Grid */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 3,
            }}
          >
            {categories.map((category) => (
              <Box
                key={category.name}
                component={Link}
                to="/categories"
                sx={{
                  textDecoration: "none",
                  position: "relative",
                  height: { xs: 220, md: 240 },
                  backgroundColor: "#111111",
                  borderRadius: 2,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    p: 2,
                    opacity: 0.85,
                    transition: "0.3s",
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    backgroundColor: "rgba(0,0,0,0.8)",
                    py: 2,
                    textAlign: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#ffffff",
                      fontWeight: "bold",
                      fontSize: 19,
                    }}
                  >
                    {category.name}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          {/* All Categories Button */}

          <Box sx={{ textAlign: "center", mt: 5 }}>
            <Button
              component={Link}
              to="/categories"
              variant="outlined"
              sx={{
                color: textPrimary,
                borderColor: gold,
                px: 4,
                py: 1.3,
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: gold,
                  color: "#111111",
                  borderColor: gold,
                },
              }}
            >
              VIEW ALL CATEGORIES
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ================= WHY CHOOSE US ================= */}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        {/* Section Heading */}

        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 28, md: 38 },
              color: textPrimary,
            }}
          >
            Why Choose KaShop?
          </Typography>

          <Typography
            sx={{
              color: textSecondary,
              mt: 2,
            }}
          >
            We make your shopping experience simple and enjoyable.
          </Typography>
        </Box>

        {/* Features Grid */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
          {features.map((feature) => (
            <Box
              key={feature.title}
              sx={{
                textAlign: "center",
                p: 3,
                backgroundColor: paper,
                borderRadius: 2,
                border: `1px solid ${border}`,
                transition: "0.3s",
                "&:hover": {
                  borderColor: gold,
                  transform: "translateY(-4px)",
                },
              }}
            >
              <Box
                sx={{
                  color: goldHover,
                  mb: 2,
                }}
              >
                {feature.icon}
              </Box>

              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: 18,
                  mb: 1,
                  color: textPrimary,
                }}
              >
                {feature.title}
              </Typography>

              <Typography
                sx={{
                  color: textSecondary,
                  fontSize: 14,
                  lineHeight: 1.7,
                }}
              >
                {feature.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* ================= CALL TO ACTION ================= */}

      <Box
        sx={{
          backgroundColor: "#111111",
          textAlign: "center",
          py: { xs: 7, md: 9 },
          px: 2,
        }}
      >
        <Container maxWidth="md">
          <Typography
            component="h2"
            sx={{
              color: "#ffffff",
              fontWeight: 800,
              fontSize: { xs: 28, md: 40 },
              mb: 2,
            }}
          >
            Ready To Explore?
          </Typography>

          <Typography
            sx={{
              color: "#BBBBBB",
              mb: 4,
              lineHeight: 1.8,
            }}
          >
            Find the technology you are looking for at KaShop.
          </Typography>

          <Button
            component={Link}
            to="/products"
            variant="contained"
            sx={{
              backgroundColor: gold,
              color: "#111111",
              px: 5,
              py: 1.5,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: goldHover,
              },
            }}
          >
            SHOP NOW
          </Button>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;