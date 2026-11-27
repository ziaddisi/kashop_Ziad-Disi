import React, { useState } from 'react';

import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Grid,
  TextField,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Slider,
} from '@mui/material';

import { Link as RouterLink } from 'react-router-dom';

import useProducts from '../../hooks/useProducts';
import useAddToCart from '../../hooks/useAddToCart';

import { useTranslation } from 'react-i18next';

export default function Products() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(6);
  const [ascending, setAscending] = useState(false);
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const { data, isLoading, isError } = useProducts({
    page,
    limit,
    sortBy: 'price',
    ascending,
  });

  const {
    mutate: addToCart,
    isPending: isAdding,
  } = useAddToCart();

  const { t } = useTranslation();

  const products = data?.response?.data || [];

  const gold = '#D6AE45';
  const background = '#0b0b0b';
  const cardBackground = '#111111';

  // Search and price filtering
  const filteredProducts = products.filter((product) => {
    const name = (product.name || '').toLowerCase();
    const searchValue = search.trim().toLowerCase();
    const price = Number(product.price);

    return (
      name.includes(searchValue) &&
      price >= priceRange[0] &&
      price <= priceRange[1]
    );
  });

  const handleLimitChange = (event) => {
    setLimit(Number(event.target.value));
    setPage(1);
  };

  const handleReset = () => {
    setSearch('');
    setPriceRange([0, 5000]);
    setAscending(false);
    setPage(1);
  };

  // Loading
  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: '70vh',
          backgroundColor: background,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress sx={{ color: gold }} />
      </Box>
    );
  }

  // Error
  if (isError) {
    return (
      <Box
        sx={{
          minHeight: '70vh',
          backgroundColor: background,
          p: 4,
        }}
      >
        <Alert severity="error">
          Error loading products. Please try again later.
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: background,
        color: '#fff',
        py: { xs: 4, md: 7 },
        px: { xs: 2, sm: 3, md: 5 },
        boxSizing: 'border-box',
      }}
    >
      <Box
        sx={{
          maxWidth: 1400,
          mx: 'auto',
        }}
      >
        {/* PAGE HEADER */}

        <Box
          sx={{
            textAlign: 'center',
            mb: 6,
          }}
        >
          <Typography
            sx={{
              color: gold,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 5,
              mb: 2,
            }}
          >
            KASHOP COLLECTION
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontSize: {
                xs: 36,
                md: 54,
              },
              fontWeight: 800,
              color: '#fff',
              mb: 2,
            }}
          >
            OUR SHOP
          </Typography>

          <Typography
            sx={{
              color: '#aaa',
              maxWidth: 650,
              mx: 'auto',
              lineHeight: 1.8,
            }}
          >
            Discover our collection of premium technology
            products and find the perfect device for you.
          </Typography>
        </Box>

        {/* SEARCH */}

        <Box
          sx={{
            maxWidth: 600,
            mx: 'auto',
            mb: 6,
          }}
        >
          <TextField
            fullWidth
            placeholder="Search for products..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                color: '#fff',
                backgroundColor: '#151515',
                borderRadius: 0,

                '& fieldset': {
                  borderColor: '#444',
                },

                '&:hover fieldset': {
                  borderColor: gold,
                },

                '&.Mui-focused fieldset': {
                  borderColor: gold,
                },
              },

              '& input::placeholder': {
                color: '#999',
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* SHOP CONTENT */}

        <Grid container spacing={4}>

          {/* FILTER SIDEBAR */}

          <Grid size={{ xs: 12, md: 3 }}>
            <Box
              sx={{
                backgroundColor: cardBackground,
                border: '1px solid #292929',
                p: 3,
                position: { md: 'sticky' },
                top: 100,
              }}
            >
              <Typography
                sx={{
                  color: gold,
                  fontSize: 20,
                  fontWeight: 800,
                  mb: 4,
                }}
              >
                FILTER PRODUCTS
              </Typography>

              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Price Range
              </Typography>

              <Slider
                value={priceRange}
                onChange={(event, newValue) => {
                  setPriceRange(newValue);
                }}
                valueLabelDisplay="auto"
                min={0}
                max={5000}
                sx={{
                  color: gold,
                  mb: 2,
                }}
              />

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: gold,
                  mb: 4,
                }}
              >
                <Typography>${priceRange[0]}</Typography>
                <Typography>${priceRange[1]}</Typography>
              </Box>

              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Sort Products
              </Typography>

              <FormControl fullWidth size="small">
                <Select
                  value={ascending ? 'asc' : 'desc'}
                  onChange={(event) => {
                    setAscending(event.target.value === 'asc');
                    setPage(1);
                  }}
                  sx={{
                    color: '#fff',

                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#444',
                    },

                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: gold,
                    },

                    '& .MuiSvgIcon-root': {
                      color: gold,
                    },
                  }}
                >
                  <MenuItem value="desc">
                    Price: High to Low
                  </MenuItem>

                  <MenuItem value="asc">
                    Price: Low to High
                  </MenuItem>
                </Select>
              </FormControl>

              <Button
                fullWidth
                onClick={handleReset}
                sx={{
                  mt: 4,
                  py: 1.5,
                  color: '#111',
                  backgroundColor: gold,
                  fontWeight: 800,
                  borderRadius: 0,

                  '&:hover': {
                    backgroundColor: '#f0cc67',
                  },
                }}
              >
                RESET FILTERS
              </Button>
            </Box>
          </Grid>

          {/* PRODUCTS GRID */}

          <Grid size={{ xs: 12, md: 9 }}>

            {/* PRODUCTS HEADER */}

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
                mb: 3,
              }}
            >
              <Box>
                <Typography
                  component="h2"
                  sx={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: '#fff',
                  }}
                >
                  Curated Excellence
                </Typography>

                <Typography
                  sx={{
                    color: '#888',
                    fontSize: 14,
                    mt: 1,
                  }}
                >
                  Showing {filteredProducts.length} products
                </Typography>
              </Box>

              <FormControl
                size="small"
                sx={{
                  minWidth: 140,

                  '& .MuiInputLabel-root': {
                    color: '#aaa',
                  },

                  '& .MuiSelect-select': {
                    color: '#fff',
                  },

                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#444',
                  },

                  '& .MuiSvgIcon-root': {
                    color: gold,
                  },
                }}
              >
                <InputLabel>Show</InputLabel>

                <Select
                  value={limit}
                  label="Show"
                  onChange={handleLimitChange}
                >
                  <MenuItem value={3}>3 Products</MenuItem>
                  <MenuItem value={6}>6 Products</MenuItem>
                  <MenuItem value={9}>9 Products</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* EMPTY STATE */}

            {filteredProducts.length === 0 ? (
              <Box
                sx={{
                  textAlign: 'center',
                  py: 10,
                  border: '1px solid #292929',
                }}
              >
                <Typography
                  sx={{
                    color: '#aaa',
                    fontSize: 18,
                  }}
                >
                  No products found.
                </Typography>
              </Box>
            ) : (

              /* PRODUCT CARDS */

              <Grid container spacing={3}>
                {filteredProducts.map((product) => (
                  <Grid
                    key={product.id}
                    size={{
                      xs: 12,
                      sm: 6,
                      lg: 4,
                    }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        backgroundColor: cardBackground,
                        color: '#fff',
                        border: '1px solid #292929',
                        borderRadius: 1,
                        overflow: 'hidden',
                        transition: '0.3s ease',

                        '&:hover': {
                          borderColor: gold,
                          transform: 'translateY(-5px)',
                          boxShadow: '0 10px 30px rgba(214,174,69,0.12)',
                        },
                      }}
                    >
                      {/* PRODUCT IMAGE */}

                      <Box
                        sx={{
                          height: 220,
                          backgroundColor: '#080808',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: 2,
                        }}
                      >
                        <CardMedia
                          component="img"
                          image={product.image}
                          alt={product.name || 'Product'}
                          loading="lazy"
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      </Box>

                      {/* PRODUCT INFORMATION */}

                      <CardContent
                        sx={{
                          flexGrow: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          p: 2.5,
                        }}
                      >
                        <Typography
                          component="h3"
                          sx={{
                            color: '#fff',
                            fontSize: 18,
                            fontWeight: 600,
                            minHeight: 55,
                            mb: 1,
                          }}
                        >
                          {product.name}
                        </Typography>

                        <Typography
                          sx={{
                            color: gold,
                            fontSize: 18,
                            fontWeight: 700,
                            mb: 3,
                          }}
                        >
                          ${product.price}
                        </Typography>

                        <Box
                          sx={{
                            mt: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1.5,
                          }}
                        >
                          {/* ADD TO CART */}

                          <Button
                            fullWidth
                            variant="outlined"
                            disabled={isAdding}
                            onClick={() =>
                              addToCart({
                                ProductId: product.id,
                                count: 1,
                              })
                            }
                            sx={{
                              color: '#fff',
                              borderColor: '#555',
                              borderRadius: 0,
                              py: 1.3,
                              fontWeight: 600,

                              '&:hover': {
                                borderColor: gold,
                                backgroundColor: 'rgba(214,174,69,0.08)',
                              },
                            }}
                          >
                            {t('Add to Cart')}
                          </Button>

                          {/* VIEW DETAILS */}

                          <Button
                            fullWidth
                            component={RouterLink}
                            to={`/products/${product.id}`}
                            sx={{
                              color: gold,
                              border: '1px solid #292929',
                              borderRadius: 0,
                              py: 1.2,
                              fontWeight: 600,

                              '&:hover': {
                                borderColor: gold,
                                backgroundColor: 'rgba(214,174,69,0.08)',
                              },
                            }}
                          >
                            View Details
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}