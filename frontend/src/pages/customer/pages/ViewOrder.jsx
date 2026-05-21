import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Avatar, Box, Card, IconButton, Menu, MenuItem, Rating, TextField, Typography } from '@mui/material';
import { MoreVert } from '@mui/icons-material';
import { addToCart, underControl } from '../../../redux/userSlice';
import { BasicButton, GreenButton } from '../../../utils/buttonStyles';
import { getProductDetails, updateStuff } from '../../../redux/userHandle';
import Popup from '../../../components/Popup';
import { generateRandomColor, timeAgo } from '../../../utils/helperFunctions';

const ViewOrder = () => {
    const dispatch = useDispatch();
    const params = useParams();
    const productID = params.id;

    const { currentUser, currentRole, productDetails, loading, status, error, responseReview, responseDetails } = useSelector(state => state.user);

    useEffect(() => {
        dispatch(getProductDetails(productID));
    }, [productID, dispatch]);

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const [anchorElMenu, setAnchorElMenu] = useState(null);

    const handleOpenMenu = (event) => {
        setAnchorElMenu(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setAnchorElMenu(null);
    };

    const handleRatingChange = (event, newRating) => {
        setRating(newRating);
    };

    const deleteHandler = (reviewId) => {
        const fields = { reviewId };

        dispatch(updateStuff(fields, productID, "deleteProductReview"));
    };

    const reviewer = currentUser && currentUser._id

    const handleSubmit = (event) => {
        event.preventDefault();

        if (rating === 0) {
            setMessage("Please select a rating.");
            setShowPopup(true);
        } else {
            const fields = { rating, comment, reviewer };
            dispatch(updateStuff(fields, productID, "addReview"));
            setRating(0);
            setComment('');
        }
    };

    useEffect(() => {
        if (status === "updated") {
            dispatch(getProductDetails(productID));
            dispatch(underControl());
        } else if (responseReview) {
            setMessage("You have already submitted a review for this product.");
            setShowPopup(true);
        } else if (error) {
            setMessage("Network Error");
            setShowPopup(true);
        }
    }, [dispatch, responseReview, productID, status, error]);

    return (
        <>
            {loading ?
                <LoadingWrapper>Loading...</LoadingWrapper>
                :
                <PageWrapper>
                    {
                        responseDetails ?
                            <StatusBox>Product not found</StatusBox>
                            :
                            <>
                                <ProductContainer>
                                    <ProductImage src={productDetails && productDetails.productImage} alt={productDetails && productDetails.productName} />
                                    <ProductInfo>
                                        <ProductName>{productDetails && productDetails.productName}</ProductName>
                                        <PriceContainer>
                                            <PriceCost>₹{productDetails && productDetails.price && productDetails.price.cost}</PriceCost>
                                            <PriceMrp>₹{productDetails && productDetails.price && productDetails.price.mrp}</PriceMrp>
                                            <PriceDiscount>{productDetails && productDetails.price && productDetails.price.discountPercent}% off</PriceDiscount>
                                        </PriceContainer>
                                        <Description>{productDetails && productDetails.description}</Description>
                                        <ProductDetails>
                                            <p>Category: <strong>{productDetails && productDetails.category}</strong></p>
                                            <p>Subcategory: <strong>{productDetails && productDetails.subcategory}</strong></p>
                                        </ProductDetails>
                                    </ProductInfo>
                                </ProductContainer>

                                {
                                    currentRole === "Customer" &&
                                    <>
                                        <ButtonContainer>
                                            <BasicButton
                                                onClick={() => dispatch(addToCart(productDetails))}
                                                size="large"
                                                sx={{ px: 4, py: 1.5 }}
                                            >
                                                Add to Cart
                                            </BasicButton>
                                        </ButtonContainer>

                                        <form onSubmit={handleSubmit}>
                                            <ReviewWritingContainer>
                                                <Typography variant="h6" sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, color: '#0F172A' }}>
                                                    Share Your Review
                                                </Typography>
                                                <Box>
                                                    <Rating
                                                        name="rating"
                                                        value={rating}
                                                        onChange={handleRatingChange}
                                                        size="large"
                                                    />
                                                </Box>
                                                <TextField
                                                    label="Write a Review"
                                                    variant="outlined"
                                                    multiline
                                                    rows={3}
                                                    value={comment}
                                                    onChange={(e) => setComment(e.target.value)}
                                                    sx={{ 
                                                        width: "100%",
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '10px'
                                                        }
                                                    }}
                                                    required
                                                />
                                                <Box sx={{ textAlign: 'right', width: '100%' }}>
                                                    <GreenButton type="submit" sx={{ px: 3, py: 1 }}>
                                                        Submit Review
                                                    </GreenButton>
                                                </Box>
                                            </ReviewWritingContainer>
                                        </form>
                                    </>
                                }

                                <SectionHeader>
                                    <Typography variant="h5" sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, color: '#0F172A' }}>
                                        Customer Reviews
                                    </Typography>
                                </SectionHeader>

                                {productDetails.reviews && productDetails.reviews.length > 0 ? (
                                    <ReviewContainer>
                                        {productDetails.reviews.map((review, index) => (
                                            <ReviewCard key={index}>
                                                <ReviewCardDivision>
                                                    <Avatar sx={{ width: "48px", height: "48px", marginRight: "1rem", backgroundColor: generateRandomColor(review._id), fontSize: '1rem', fontWeight: 600 }}>
                                                        {String(review.reviewer.name).charAt(0)}
                                                    </Avatar>
                                                    <ReviewDetails>
                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                                                            <Typography sx={{ fontWeight: 600, color: '#0F172A', fontFamily: '"Montserrat", sans-serif' }}>
                                                                {review.reviewer.name}
                                                            </Typography>
                                                            <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                                                                {timeAgo(review.date)}
                                                            </Typography>
                                                        </Box>
                                                        <Rating value={review.rating} readOnly size="small" sx={{ mb: 1 }} />
                                                        <Typography sx={{ color: '#334155', fontSize: '0.9375rem', lineHeight: 1.5 }}>
                                                            {review.comment}
                                                        </Typography>
                                                    </ReviewDetails>
                                                    {review.reviewer._id === reviewer &&
                                                        <>
                                                            <IconButton onClick={handleOpenMenu} sx={{ color: '#94A3B8', p: 0.5 }}>
                                                                 <MoreVert />
                                                            </IconButton>
                                                            <Menu
                                                                id="menu-appbar"
                                                                anchorEl={anchorElMenu}
                                                                anchorOrigin={{
                                                                    vertical: 'bottom',
                                                                    horizontal: 'left',
                                                                }}
                                                                keepMounted
                                                                transformOrigin={{
                                                                    vertical: 'top',
                                                                    horizontal: 'left',
                                                                }}
                                                                open={Boolean(anchorElMenu)}
                                                                onClose={handleCloseMenu}
                                                                onClick={handleCloseMenu}
                                                            >
                                                                <MenuItem onClick={() => {
                                                                    handleCloseMenu()
                                                                }}>
                                                                    <Typography textAlign="center">Edit</Typography>
                                                                </MenuItem>
                                                                <MenuItem onClick={() => {
                                                                    deleteHandler(review._id)
                                                                    handleCloseMenu()
                                                                }}>
                                                                    <Typography textAlign="center">Delete</Typography>
                                                                </MenuItem>
                                                            </Menu>
                                                        </>
                                                    }
                                                </ReviewCardDivision>
                                            </ReviewCard>
                                        ))}
                                    </ReviewContainer>
                                )
                                    :
                                    <NoReviewsBox>
                                        <Typography sx={{ color: '#64748B', fontFamily: '"Poppins", sans-serif' }}>
                                            No reviews found yet. Be the first to share your thoughts!
                                        </Typography>
                                    </NoReviewsBox>
                                }
                            </>
                    }
                </PageWrapper>
            }
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default ViewOrder;

const LoadingWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
  font-family: 'Poppins', sans-serif;
  color: #64748B;
`;

const StatusBox = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 250px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  color: #64748B;
`;

const PageWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;
`;

const ProductContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
    background: #FFFFFF;
    border-radius: 16px;
    border: 1px solid rgba(15, 23, 42, 0.05);
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.03);
    padding: 32px;
    margin-bottom: 32px;
    @media (min-width: 768px) {
        flex-direction: row;
        align-items: flex-start;
    }
`;

const ProductImage = styled.img`
    width: 100%;
    max-width: 400px;
    height: 350px;
    object-fit: contain;
    border-radius: 12px;
    border: 1px solid rgba(15, 23, 42, 0.05);
    padding: 16px;
    background-color: #FAFBFC;
    @media (max-width: 768px) {
        max-width: 100%;
        height: 280px;
    }
`;

const ProductInfo = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
`;

const ProductName = styled.h1`
    font-family: 'Montserrat', sans-serif;
    font-weight: 700;
    font-size: 2rem;
    color: #0F172A;
    line-height: 1.3;
`;

const PriceContainer = styled.div`
    display: flex;
    gap: 12px;
    margin-top: 12px;
    align-items: center;
`;

const PriceMrp = styled.p`
    text-decoration: line-through;
    color: #94A3B8;
    font-size: 1.05rem;
    font-family: 'Poppins', sans-serif;
`;

const PriceCost = styled.h3`
    font-size: 1.75rem;
    font-weight: 700;
    color: #0F172A;
    font-family: 'Poppins', sans-serif;
`;

const PriceDiscount = styled.p`
    color: #10B981;
    font-weight: 600;
    font-size: 0.875rem;
    background: rgba(16, 185, 129, 0.1);
    padding: 4px 10px;
    border-radius: 6px;
`;

const Description = styled.p`
    margin-top: 24px;
    font-family: 'Poppins', sans-serif;
    color: #475569;
    line-height: 1.6;
    font-size: 0.9375rem;
`;

const ProductDetails = styled.div`
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid rgba(15, 23, 42, 0.06);
    display: flex;
    gap: 24px;
    flex-wrap: wrap;
    p {
      font-size: 0.875rem;
      color: #64748B;
      font-weight: 500;
      strong {
        color: #334155;
      }
    }
`;

const ButtonContainer = styled.div`
    margin-bottom: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
`;

const ReviewWritingContainer = styled.div`
    margin: 32px auto;
    max-width: 700px;
    display: flex;
    gap: 1.5rem;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    background: #FFFFFF;
    border-radius: 16px;
    border: 1px solid rgba(15, 23, 42, 0.05);
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.03);
    padding: 32px;
`;

const SectionHeader = styled.div`
    max-width: 1200px;
    margin: 48px auto 24px;
    padding: 0 8px;
    border-bottom: 2px solid rgba(15, 23, 42, 0.04);
    padding-bottom: 8px;
`;

const ReviewContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const ReviewCard = styled(Card)`
  && {
    background-color: white;
    border-radius: 12px;
    border: 1px solid rgba(15, 23, 42, 0.05);
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.02);
    margin-bottom: 20px;
    padding: 20px;
  }
`;

const ReviewCardDivision = styled.div`
  display: flex;
  align-items: flex-start;
`;

const ReviewDetails = styled.div`
  flex: 1;
`;

const NoReviewsBox = styled.div`
    max-width: 1200px;
    margin: 0 auto 32px;
    padding: 32px;
    background-color: #FFFFFF;
    border-radius: 12px;
    border: 1px dashed rgba(15, 23, 42, 0.1);
    text-align: center;
`;