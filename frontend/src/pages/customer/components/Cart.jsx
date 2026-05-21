import React, { useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Container, Divider, Grid, IconButton, Paper, Typography } from '@mui/material';
import styled from 'styled-components';
import emptyCart from "../../../assets/cartimg.png"
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import KeyboardDoubleArrowUpIcon from '@mui/icons-material/KeyboardDoubleArrowUp';
import { addToCart, removeAllFromCart, removeFromCart } from '../../../redux/userSlice';
import { BasicButton, LightPurpleButton } from '../../../utils/buttonStyles';
import { useNavigate } from 'react-router-dom';
import { updateCustomer } from '../../../redux/userHandle';

const Cart = ({ setIsCartOpen }) => {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const { currentUser } = useSelector((state) => state.user);

    let cartDetails = currentUser.cartDetails;

    const handleRemoveFromCart = (product) => {
        dispatch(removeFromCart(product));
    };

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    const handleRemoveAllFromCart = () => {
        dispatch(removeAllFromCart());
    };

    const totalQuantity = cartDetails.reduce((total, item) => total + item.quantity, 0);
    const totalOGPrice = cartDetails.reduce((total, item) => total + (item.quantity * item.price.mrp), 0);
    const totalNewPrice = cartDetails.reduce((total, item) => total + (item.quantity * item.price.cost), 0);

    const productViewHandler = (productID) => {
        navigate("/product/view/" + productID)
        setIsCartOpen(false)
    }

    const productBuyingHandler = (id) => {
        console.log(currentUser);
        dispatch(updateCustomer(currentUser, currentUser._id));
        setIsCartOpen(false)
        navigate(`/product/buy/${id}`)
    }

    const allProductsBuyingHandler = () => {
        console.log(currentUser);
        dispatch(updateCustomer(currentUser, currentUser._id));
        setIsCartOpen(false)
        navigate("/Checkout")
    }

    const priceContainerRef = useRef(null);

    const handleScrollToBottom = () => {
        if (priceContainerRef.current) {
            priceContainerRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const firstCartItemRef = useRef(null);

    const handleScrollToTop = () => {
        if (firstCartItemRef.current) {
            firstCartItemRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };
    return (
        <StyledContainer>
            <TopContainer>
                <LightPurpleButton onClick={() => {
                    setIsCartOpen(false)
                }}>
                    <KeyboardDoubleArrowLeftIcon /> Continue Shopping
                </LightPurpleButton>
                {cartDetails.length > 0 && (
                    <IconButton
                        sx={{ backgroundColor: "#0F172A", color: "white", '&:hover': { backgroundColor: '#1E293B' } }}
                        onClick={handleScrollToTop}
                    >
                        <KeyboardDoubleArrowUpIcon />
                    </IconButton>
                )}
            </TopContainer>
            {cartDetails.length === 0 ? (
                <CartImage src={emptyCart} />
            ) : (
                <CardGrid container spacing={2}>
                    {cartDetails.map((data, index) => (
                        <Grid
                            item xs={12}
                            key={index}
                            ref={index === 0 ? firstCartItemRef : null}
                        >
                            <CartItem>
                                <ProductImage src={data.productImage} />
                                <ProductDetails>
                                    <Typography variant="h6">
                                        {data.productName}
                                    </Typography>
                                    <Typography variant="subtitle2">
                                        Original Price: ₹{data.price.mrp}
                                    </Typography>
                                    <Typography variant="subtitle2">
                                        Discount: {data.price.discountPercent}% Off
                                    </Typography>
                                    <Typography variant="subtitle2">
                                        Final Price: ₹{data.price.cost}
                                    </Typography>
                                    <Typography variant="subtitle2">
                                        Quantity: {data.quantity}
                                    </Typography>
                                    <Typography variant="subtitle2">
                                        Total: ₹{data.quantity * data.price.cost}
                                    </Typography>
                                    <ButtonContainer>
                                        <Button
                                            variant="outlined"
                                            color="error"
                                            onClick={() => handleRemoveFromCart(data)}
                                        >
                                            -1
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            color="success"
                                            onClick={() => handleAddToCart(data)}
                                        >
                                            +1
                                        </Button>
                                    </ButtonContainer>
                                    <ButtonContainer>
                                        <BasicButton
                                            sx={{ mt: 2 }}
                                            onClick={() => productViewHandler(data._id)}
                                        >
                                            View
                                        </BasicButton>
                                        <Button
                                            variant="contained"
                                            color="success"
                                            sx={{ mt: 2 }}
                                            onClick={() => productBuyingHandler(data._id)}
                                        >
                                            Buy
                                        </Button>
                                    </ButtonContainer>
                                </ProductDetails>
                            </CartItem>
                        </Grid>
                    ))}
                    <StyledPaper ref={priceContainerRef}>
                        <Title>
                            PRICE DETAILS
                        </Title>
                        <Divider sx={{ my: 1 }} />
                        <DetailsContainer>
                            Price ({totalQuantity} items) = ₹{totalOGPrice}
                            <br /><br />
                            Discount = ₹{totalOGPrice - totalNewPrice}
                            <Divider sx={{ my: 1 }} />
                            Total Amount = ₹{totalNewPrice}
                        </DetailsContainer>
                        <Divider sx={{ my: 1, mb: 4 }} />
                        {cartDetails.length > 0 && (
                            <Button
                                variant="contained"
                                color="success"
                                onClick={allProductsBuyingHandler}
                            >
                                Buy All
                            </Button>
                        )}
                    </StyledPaper>
                </CardGrid>
            )}

            {cartDetails.length > 0 && (
                <BottomContainer>
                    <Button
                        variant="contained"
                        color="success"
                        onClick={handleScrollToBottom}>
                        View Bill
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleRemoveAllFromCart}
                    >
                        Remove All
                    </Button>
                </BottomContainer>
            )}

        </StyledContainer>
    );
};

export default Cart;

const StyledContainer = styled(Container)`
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #F8FAFC;
  min-height: 100%;
`;

const TopContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  position: sticky;
  top: 0;
  padding: 12px 0 16px;
  background-color: #F8FAFC;
  z-index: 1;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
`;

const StyledPaper = styled(Paper)`
  padding: 24px;
  display: flex;
  margin-top: 1.5rem;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
`;

const CardGrid = styled(Grid)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

const Title = styled.p`
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Montserrat', sans-serif;
  color: #0F172A;
  letter-spacing: 0.05em;
`;

const DetailsContainer = styled.div`
  margin-top: 1rem;
  color: #475569;
  line-height: 1.8;
`;

const CartItem = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 16px;
  background-color: #FFFFFF;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  width: 100%;
`;

const CartImage = styled.img`
  width: 70%;
  max-width: 280px;
  margin: 2rem auto;
  opacity: 0.85;
`;

const ProductImage = styled.img`
  width: 90px;
  height: 90px;
  object-fit: contain;
  margin-right: 16px;
  border-radius: 8px;
  background: #F8FAFC;
  padding: 4px;
`;

const ProductDetails = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 4px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const BottomContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  position: sticky;
  bottom: 0;
  padding: 16px 0;
  background-color: #F8FAFC;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
`;
