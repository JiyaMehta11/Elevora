import React, { useEffect, useState } from 'react';
import { Box, Grid } from '@mui/material';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { BasicButton, BrownButton, DarkRedButton, IndigoButton } from '../../../utils/buttonStyles';
import { useNavigate } from 'react-router-dom';
import { deleteStuff, getProductsbySeller } from '../../../redux/userHandle';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate.jsx';
import AddCardIcon from '@mui/icons-material/AddCard';
import DeleteIcon from "@mui/icons-material/Delete";
import UploadIcon from '@mui/icons-material/Upload';
import AlertDialogSlide from '../../../components/AlertDialogSlide';

const ShowProducts = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { currentUser, currentRole, loading, sellerProductData, responseSellerProducts } = useSelector(state => state.user);

  const sellerID = currentUser._id

  const [dialog, setDialog] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    dispatch(getProductsbySeller(currentUser._id));
  }, [dispatch, currentUser._id])

  const deleteHandler = (deleteID, address) => {
    dispatch(deleteStuff(deleteID, address))
      .then(() => {
        dispatch(getProductsbySeller(currentUser._id));
      })
  }

  const deleteAllProducts = () => {
    deleteHandler(sellerID, "DeleteProducts")
  }

  const actions = [
    {
      icon: <AddCardIcon color="primary" />, name: 'Add New Product',
      action: () => navigate("/Seller/addproduct")
    },
    {
      icon: <DeleteIcon color="error" />, name: 'Delete All Products',
      action: () => {
        setDialog("Do you want to delete all products ?")
        setShowDialog(true)
      }
    },
  ];

  const shopcartActions = [
    {
      icon: <AddCardIcon color="primary" />, name: 'Add New Product',
      action: () => navigate("/Seller/addproduct")
    },
    {
      icon: <UploadIcon color="success" />, name: 'Upload New Product',
      action: () => navigate("/Seller/uploadproducts")
    },
    {
      icon: <DeleteIcon color="error" />, name: 'Delete All Products',
      action: () => {
        setDialog("Do you want to delete all products ?")
        setShowDialog(true)
      }
    },
  ];

  return (
    <>
      {loading ?
        <LoadingWrapper>Loading...</LoadingWrapper>
        :
        <PageWrapper>
          {
            responseSellerProducts ?
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                <IndigoButton onClick={() => navigate("/Seller/addproduct")}>
                  Add Product
                </IndigoButton>
                <br /><br />
                {
                  currentRole === "Shopcart" &&
                  <BrownButton onClick={() => navigate("/Seller/uploadproducts")}>
                    Upload Product
                  </BrownButton>
                }
              </Box>
              :
              <>
                {Array.isArray(sellerProductData) && sellerProductData.length > 0 &&
                  <ProductGrid container spacing={3}>
                    {sellerProductData.map((data, index) => (
                      <Grid item xs={12} sm={6} md={4}
                        key={index}
                      >
                        <ProductContainer>
                          <ProductImage src={data.productImage} />
                          <ProductName>{data.productName}</ProductName>
                          <PriceMrp>{data.price.mrp}</PriceMrp>
                          <PriceCost>₹{data.price.cost}</PriceCost>
                          <PriceDiscount>{data.price.discountPercent}% off</PriceDiscount>
                          <StockText stock={data.quantity}>
                            {data.quantity === 0
                              ? "Out of Stock"
                              : `Stock: ${data.quantity}`}
                          </StockText>
                          <ButtonContainer>
                            <DarkRedButton
                              onClick={() => deleteHandler(data._id, "DeleteProduct")}
                            >
                              Delete
                            </DarkRedButton>
                            <BasicButton
                              onClick={() => navigate("/Seller/products/product/" + data._id)}
                            >
                              View & Edit
                            </BasicButton>
                          </ButtonContainer>
                        </ProductContainer>
                      </Grid>
                    ))}
                  </ProductGrid>
                }
                {
                  currentRole === "Shopcart"
                    ?
                    <SpeedDialTemplate actions={shopcartActions} />
                    :
                    <SpeedDialTemplate actions={actions} />
                }
              </>
          }
        </PageWrapper>
      }
      <AlertDialogSlide dialog={dialog} showDialog={showDialog} setShowDialog={setShowDialog} taskHandler={deleteAllProducts} />
    </>
  )
};

export default ShowProducts;

const LoadingWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  font-family: 'Poppins', sans-serif;
  color: #64748B;
`;

const PageWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
`;

const ProductContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--card-padding);
  background: #FFFFFF;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.05);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.02);
  height: 100%;
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(91, 79, 207, 0.15);
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
  }
`;

const ProductGrid = styled(Grid)`
  display: flex;
  align-items: stretch;
`;

const ProductImage = styled.img`
  width: 100%;
  max-width: 200px;
  height: 180px;
  object-fit: contain;
  margin-bottom: 12px;
`;

const ProductName = styled.p`
  font-weight: 600;
  font-size: 0.9375rem;
  text-align: center;
  color: #0F172A;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
`;

const PriceMrp = styled.p`
  margin-top: 8px;
  text-align: center;
  text-decoration: line-through;
  color: #94A3B8;
  font-size: 0.875rem;
`;

const PriceCost = styled.h3`
  margin-top: 4px;
  text-align: center;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0F172A;
`;

const PriceDiscount = styled.p`
  margin-top: 4px;
  text-align: center;
  color: #10B981;
  font-weight: 600;
  font-size: 0.8125rem;
  background: rgba(16, 185, 129, 0.1);
  padding: 4px 10px;
  border-radius: 6px;
  display: inline-block;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: auto;
  padding-top: 16px;
  width: 100%;
`;

const StockText = styled.p`
  margin-top: 8px;
  text-align: center;
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  display: inline-block;
  color: ${(props) => (props.stock === 0 ? '#EF4444' : '#10B981')};
  background: ${(props) => (props.stock === 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)')};
`;