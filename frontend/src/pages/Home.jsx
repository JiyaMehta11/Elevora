import React, { useEffect, useState } from 'react';
import { Box, Container, styled } from '@mui/material';
import Slide from './Slide';
import Banner from './Banner';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../redux/userHandle';
import ProductsMenu from './customer/components/ProductsMenu';
import { NewtonsCradle } from '@uiball/loaders';
import { Link } from 'react-router-dom';

const Home = () => {
  const adURL =
    'https://rukminim1.flixcart.com/flap/464/708/image/1f03e99f6dc9f7a6.jpg?q=70';

  const dispatch = useDispatch();

  const { productData, responseProducts, error } = useSelector((state) => state.user);

  const [showNetworkError, setShowNetworkError] = useState(false);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const timeoutId = setTimeout(() => {
        setShowNetworkError(true);
      }, 40000);

      return () => clearTimeout(timeoutId);
    }
  }, [error]);

  return (
    <div id="top">
      <Container
        sx={{
          display: 'none',
          gap: 1,
          py: 1.5,
          '@media (max-width: 600px)': {
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
          },
        }}
      >
        <ProductsMenu dropName="Categories" />
        <ProductsMenu dropName="Products" />
      </Container>
      <BannerBox>
        <Banner />
      </BannerBox>

      {showNetworkError ? (
        <StyledContainer>
          <StatusMessage>Sorry, network error.</StatusMessage>
          <StatusSubtext>Please check your connection and try again.</StatusSubtext>
        </StyledContainer>
      ) : error ? (
        <StyledContainer>
          <StatusMessage>Loading products...</StatusMessage>
          <NewtonsCradle size={70} speed={1.4} color="#5B4FCF" />
        </StyledContainer>
      ) : (
        <>
          {responseProducts ? (
            <>
              <StyledContainer>
                <StatusMessage>No products found right now</StatusMessage>
                <StatusSubtext>
                  Become a seller to add products —{' '}
                  <JoinLink to={"/Sellerregister"}>Join now</JoinLink>
                </StatusSubtext>
              </StyledContainer>
            </>
          ) : (
            <>
              <Component>
                <LeftComponent>
                  <Slide products={productData} title="Top Selection" />
                </LeftComponent>

                <RightComponent>
                  <AdImage src={adURL} alt="Special offers" />
                </RightComponent>
              </Component>

              <Slide products={productData} title="Deals of the Day" />
              <Slide products={productData} title="Suggested Items" />
              <Slide products={productData} title="Discounts for You" />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Home;

const StyledContainer = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
  min-height: 200px;
`;

const StatusMessage = styled('h2')`
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 1.5rem;
  color: #0F172A;
  text-align: center;
`;

const StatusSubtext = styled('p')`
  color: #64748B;
  text-align: center;
  font-size: 1rem;
`;

const JoinLink = styled(Link)`
  color: #5B4FCF;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const BannerBox = styled(Box)`
  padding: 16px;
  max-width: 1400px;
  margin: 0 auto;
`;

const Component = styled(Box)`
  display: flex;
  gap: 12px;
  max-width: 1400px;
  margin: 12px auto 0;
  padding: 0 12px;
`;

const LeftComponent = styled(Box)(({ theme }) => ({
  width: '83%',
  [theme.breakpoints.down('md')]: {
    width: '100%',
  },
}));

const RightComponent = styled(Box)(({ theme }) => ({
  marginTop: 10,
  background: '#FFFFFF',
  width: '17%',
  marginLeft: 0,
  padding: '12px',
  textAlign: 'center',
  borderRadius: '16px',
  boxShadow: '0 4px 20px rgba(15, 23, 42, 0.08)',
  border: '1px solid rgba(15, 23, 42, 0.06)',
  overflow: 'hidden',
  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}));

const AdImage = styled('img')`
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
`;
