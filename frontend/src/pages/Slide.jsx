import { Divider, Box, Typography, Button, styled, Container } from '@mui/material';

import { Link, useNavigate } from 'react-router-dom';
import Carousel from 'react-multi-carousel';
import "react-multi-carousel/lib/styles.css";

const Slide = ({ products, title }) => {
    const navigate = useNavigate()

    return (
        <Component>
            <Deal>
                <DealText>{title}</DealText>

                <ViewAllButton
                    variant="contained"
                    onClick={() => { navigate("/Products") }}
                >
                    View All
                </ViewAllButton>
            </Deal>

            <Divider />

            <Carousel
                swipeable={false}
                draggable={false}
                responsive={responsive}
                centerMode={true}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={10000}
                keyBoardControl={true}
                showDots={false}
                containerClass="carousel-container"
                dotListClass="custom-dot-list-style"
                itemClass="carousel-item-padding-40-px">
                {
                    products.map((product, index) => (
                        <Link key={index} to={`/product/view/${product._id}`} style={{ textDecoration: 'none' }}>
                            <ProductCardBox textAlign="center">
                                <ImageWrapper>
                                    <Image src={product.productImage} alt={product.productName} />
                                </ImageWrapper>
                                <TitleText>{product.productName}</TitleText>
                                <TextContainer>
                                    <MrpText>{product.price.mrp}</MrpText>
                                    <PriceText>₹{product.price.cost}</PriceText>
                                    <DiscountText>{product.price.discountPercent}</DiscountText>
                                </TextContainer>
                                <TaglineText>{product.tagline}</TaglineText>
                            </ProductCardBox>
                        </Link>
                    ))
                }
            </Carousel>
        </Component>
    )
}

export default Slide;

const responsive = {
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 5,
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 2,
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
    }
};

const Component = styled(Box)`
    margin: 24px auto;
    max-width: 1400px;
    background: #FFFFFF;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
    border: 1px solid rgba(15, 23, 42, 0.05);
    overflow: hidden;
`;

const Deal = styled(Box)`
    display: flex;
    align-items: center;
    padding: 16px 24px;
    background: linear-gradient(90deg, rgba(91, 79, 207, 0.04) 0%, transparent 100%);
`

const DealText = styled(Typography)`
    font-size: 1.25rem;
    font-weight: 700;
    font-family: 'Montserrat', sans-serif;
    line-height: 1.4;
    margin-right: 25px;
    color: #0F172A;
`

const ViewAllButton = styled(Button)`
    margin-left: auto;
    background: linear-gradient(135deg, #5B4FCF 0%, #7B6FE8 100%);
    border-radius: 10px;
    font-size: 0.8125rem;
    font-weight: 600;
    text-transform: none;
    box-shadow: none;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    color: #FFFFFF;
    &:hover {
      background: linear-gradient(135deg, #7B6FE8 0%, #9B8FFF 100%);
      box-shadow: 0 4px 12px rgba(91, 79, 207, 0.15);
    }
`;

const ProductCardBox = styled(Box)`
    padding: var(--card-padding);
    border-radius: 12px;
    border: 1px solid transparent;
    transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
        transform: translateY(-4px);
        border-color: rgba(91, 79, 207, 0.12);
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        background: #FAFBFC;
    }
`;

const ImageWrapper = styled(Box)`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 160px;
    padding: 8px;
`;

const Image = styled('img')({
    maxWidth: '100%',
    maxHeight: 150,
    objectFit: 'contain',
})

const TitleText = styled(Typography)`
    font-size: 0.875rem;
    font-weight: 600;
    margin-top: 8px;
    color: #0F172A;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 4px;
`;

const MrpText = styled(Typography)`
    font-size: 0.8125rem;
    color: #94A3B8;
    text-decoration: line-through;
`;

const PriceText = styled(Typography)`
    font-size: 1rem;
    font-weight: 700;
    color: #0F172A;
`;

const DiscountText = styled(Typography)`
    font-size: 0.8125rem;
    font-weight: 600;
    color: #10B981;
    background: rgba(16, 185, 129, 0.1);
    padding: 2px 8px;
    border-radius: 6px;
`;

const TaglineText = styled(Typography)`
    font-size: 0.75rem;
    color: #64748B;
    margin-top: 4px;
    padding: 0 8px;
`;

const TextContainer = styled(Container)`
    display: flex;
    gap: 8px;
    justify-content: center;
    align-items: center;
    margin: 8px 0;
`;