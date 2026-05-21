import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import SalesCard from "../components/SalesCard";
import {
  Add as AddIcon,
  Storefront as StorefrontIcon,
  ShoppingCart as ShoppingCartIcon,
  TrendingUp as TrendingUpIcon,
  ArrowForward as ArrowForwardIcon,
} from "@mui/icons-material";

import {
  getProductsbySeller,
  getSpecificProducts
} from "../../../redux/userHandle";

const SellerHomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    currentUser,
    sellerProductData,
    specificProductData,
    loading
  } = useSelector(state => state.user);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getProductsbySeller(currentUser._id));
      dispatch(
        getSpecificProducts(
          currentUser._id,
          "getOrderedProductsBySeller"
        )
      );
    }
  }, [dispatch, currentUser]);

  const totalProducts = sellerProductData?.length || 0;
  const totalOrders = specificProductData?.length || 0;

  // Calculate gross revenue
  const estimatedRevenue = Array.isArray(specificProductData)
    ? specificProductData.reduce((acc, item) => acc + (item.price?.cost || 0) * (item.quantity || 1), 0)
    : 0;

  // Low stock check (quantity < 3)
  const lowStockProducts = Array.isArray(sellerProductData)
    ? sellerProductData.filter((item) => (item.quantity ?? 1) < 3)
    : [];
  
  const lowStockCount = lowStockProducts.length;

  // Sort orders or products to get the most recent ones
  const recentOrders = Array.isArray(specificProductData)
    ? [...specificProductData].reverse().slice(0, 4)
    : [];

  const recentListings = Array.isArray(sellerProductData)
    ? [...sellerProductData].reverse().slice(0, 4)
    : [];

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, maxWidth: 1440, mx: "auto" }}>
      {/* Header section */}
      <Box sx={{ mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography
            variant="h4"
            fontWeight="700"
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              color: 'text.primary',
              mb: 0.5
            }}
          >
            Dashboard Overview
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Welcome back, <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>{currentUser?.name || 'Seller'}</Box> • Managing <Box component="span" sx={{ fontWeight: 600 }}>{currentUser?.shopName}</Box>
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => navigate("/Seller/addproduct")}
          sx={{
            px: 3,
            py: 1.2,
            borderRadius: 2.5,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0 4px 12px rgba(91, 79, 207, 0.2)',
            }
          }}
        >
          Add Product
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <Typography variant="h6" sx={{ color: 'text.secondary' }}>
            Loading dashboard analytics...
          </Typography>
        </Box>
      ) : (
        <Stack spacing={4}>
          {/* Analytics Strip */}
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <SalesCard
                title="Active Products"
                total={totalProducts}
                subtitle="Listed items in catalog"
                color="primary"
                icon="lucide:package"
                onClick={() => navigate("/Seller/products")}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <SalesCard
                title="Total Orders"
                total={totalOrders}
                subtitle="Products ordered by customers"
                color="success"
                icon="lucide:shopping-bag"
                onClick={() => navigate("/Seller/orders")}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <SalesCard
                title="Gross Revenue"
                total={estimatedRevenue}
                subtitle="Estimated gross earnings"
                color="secondary"
                icon="lucide:indian-rupee"
                prefix="₹"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <SalesCard
                title="Low Stock Alerts"
                total={lowStockCount}
                subtitle="Products with quantity < 3"
                color="error"
                icon="lucide:alert-triangle"
                onClick={() => navigate("/Seller/products")}
              />
            </Grid>
          </Grid>

          {totalProducts === 0 && totalOrders === 0 ? (
            <Card sx={{ p: 4, textAlign: 'center', border: '1px dashed rgba(15, 23, 42, 0.15)', boxShadow: 'none' }}>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1.5 }}>
                  Welcome to your Executive Console 👋
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 500, mx: 'auto', mb: 3 }}>
                  Your store is ready to receive customers. Let's create your very first product listing to get started selling.
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => navigate("/Seller/addproduct")}
                  startIcon={<AddIcon />}
                  sx={{ borderRadius: 2 }}
                >
                  Create Listing
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Grid container spacing={3}>
              {/* Recent Orders List */}
              <Grid item xs={12} md={8}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Montserrat", sans-serif' }}>
                      Recent Orders
                    </Typography>
                    {totalOrders > 0 && (
                      <Button
                        size="small"
                        endIcon={<ArrowForwardIcon />}
                        onClick={() => navigate("/Seller/orders")}
                        sx={{ color: 'primary.main', fontWeight: 600 }}
                      >
                        All Orders
                      </Button>
                    )}
                  </Box>
                  <Divider />
                  {recentOrders.length > 0 ? (
                    <TableContainer sx={{ flexGrow: 1 }}>
                      <Table>
                        <TableHead sx={{ backgroundColor: 'rgba(15, 23, 42, 0.02)' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Product</TableCell>
                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Category</TableCell>
                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }} align="center">Quantity</TableCell>
                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }} align="right">Amount</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {recentOrders.map((order, idx) => (
                            <TableRow key={idx} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Avatar
                                    src={order.productImage}
                                    variant="rounded"
                                    sx={{ width: 44, height: 44, border: '1px solid rgba(15, 23, 42, 0.06)' }}
                                  />
                                  <Box>
                                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                      {order.productName}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                      ID: {order.productID || order._id}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TableCell>
                              <TableCell sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                                {order.category}
                              </TableCell>
                              <TableCell align="center" sx={{ fontWeight: 600 }}>
                                {order.quantity}
                              </TableCell>
                              <TableCell align="right" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                ₹{order.price?.cost * order.quantity}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Box sx={{ p: 4, textAlign: 'center', flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Typography sx={{ color: 'text.secondary' }}>No customer orders placed yet.</Typography>
                    </Box>
                  )}
                </Card>
              </Grid>

              {/* Side Strip: Quick Actions & Inventory Alert */}
              <Grid item xs={12} md={4}>
                <Stack spacing={3} sx={{ height: '100%' }}>
                  {/* Quick Actions */}
                  <Card>
                    <Box sx={{ p: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Montserrat", sans-serif', mb: 2 }}>
                        Quick Actions
                      </Typography>
                      <Stack spacing={1.5}>
                        <Button
                          fullWidth
                          variant="outlined"
                          color="primary"
                          startIcon={<StorefrontIcon />}
                          onClick={() => navigate("/Seller/profile")}
                          sx={{
                            justifyContent: 'flex-start',
                            py: 1.2,
                            px: 2,
                            borderRadius: 2,
                            borderColor: 'rgba(15, 23, 42, 0.08)',
                            color: 'text.primary',
                            '&:hover': {
                              backgroundColor: 'rgba(91, 79, 207, 0.04)',
                              borderColor: 'primary.main',
                            }
                          }}
                        >
                          View Store Profile
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          color="primary"
                          startIcon={<ShoppingCartIcon />}
                          onClick={() => navigate("/Seller/orders")}
                          sx={{
                            justifyContent: 'flex-start',
                            py: 1.2,
                            px: 2,
                            borderRadius: 2,
                            borderColor: 'rgba(15, 23, 42, 0.08)',
                            color: 'text.primary',
                            '&:hover': {
                              backgroundColor: 'rgba(91, 79, 207, 0.04)',
                              borderColor: 'primary.main',
                            }
                          }}
                        >
                          Manage Store Orders
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          color="primary"
                          startIcon={<TrendingUpIcon />}
                          onClick={() => navigate("/Seller/products")}
                          sx={{
                            justifyContent: 'flex-start',
                            py: 1.2,
                            px: 2,
                            borderRadius: 2,
                            borderColor: 'rgba(15, 23, 42, 0.08)',
                            color: 'text.primary',
                            '&:hover': {
                              backgroundColor: 'rgba(91, 79, 207, 0.04)',
                              borderColor: 'primary.main',
                            }
                          }}
                        >
                          View Performance List
                        </Button>
                      </Stack>
                    </Box>
                  </Card>

                  {/* Low Stock Widget */}
                  <Card sx={{ flexGrow: 1 }}>
                    <Box sx={{ p: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Montserrat", sans-serif', mb: 2 }}>
                        Inventory Risk Alert
                      </Typography>
                      {lowStockProducts.length > 0 ? (
                        <Stack spacing={2}>
                          {lowStockProducts.slice(0, 3).map((prod, idx) => (
                            <Box key={idx} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 1.5, borderRadius: 2, backgroundColor: 'rgba(239, 68, 68, 0.04)', border: '1px solid rgba(239, 68, 68, 0.08)' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar src={prod.productImage} variant="rounded" sx={{ width: 36, height: 36 }} />
                                <Box>
                                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {prod.productName}
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                    Cost: ₹{prod.price?.cost}
                                  </Typography>
                                </Box>
                              </Box>
                              <Chip
                                label={`${prod.quantity ?? 1} left`}
                                size="small"
                                color="error"
                                variant="outlined"
                                sx={{ fontWeight: 600, borderRadius: 1.5, height: 24, fontSize: '0.75rem' }}
                              />
                            </Box>
                          ))}
                          {lowStockCount > 3 && (
                            <Button size="small" onClick={() => navigate("/Seller/products")} sx={{ color: 'error.main', fontWeight: 600, mt: 1 }}>
                              View all {lowStockCount} items
                            </Button>
                          )}
                        </Stack>
                      ) : (
                        <Box sx={{ textAlign: 'center', py: 2 }}>
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            All items are well stocked! Great job.
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Card>
                </Stack>
              </Grid>

              {/* Latest Listings Horizontal Strip */}
              <Grid item xs={12}>
                <Card sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Montserrat", sans-serif' }}>
                      Latest Listings
                    </Typography>
                    <Button
                      size="small"
                      endIcon={<ArrowForwardIcon />}
                      onClick={() => navigate("/Seller/products")}
                      sx={{ color: 'primary.main', fontWeight: 600 }}
                    >
                      Manage Products
                    </Button>
                  </Box>
                  <Grid container spacing={3}>
                    {recentListings.map((item, idx) => (
                      <Grid item xs={12} sm={6} md={3} key={idx}>
                        <Card
                          onClick={() => navigate(`/Seller/products/product/${item._id}`)}
                          sx={{
                            p: 2,
                            boxShadow: 'none',
                            border: '1px solid rgba(15, 23, 42, 0.06)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            '&:hover': {
                              transform: 'translateY(-3px)',
                              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
                              borderColor: 'primary.light'
                            }
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1.5, backgroundColor: 'rgba(15, 23, 42, 0.01)', borderRadius: 2, p: 1 }}>
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              style={{ height: 120, objectFit: 'contain', maxWidth: '100%' }}
                            />
                          </Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {item.productName}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
                            Category: {item.category}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                            <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                              ₹{item.price?.cost}
                            </Typography>
                            {item.price?.discountPercent > 0 && (
                              <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 600 }}>
                                {item.price.discountPercent}% OFF
                              </Typography>
                            )}
                          </Box>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Card>
              </Grid>
            </Grid>
          )}
        </Stack>
      )}
    </Box>
  );
};

export default SellerHomePage;