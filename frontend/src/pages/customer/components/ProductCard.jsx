import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {

    const navigate = useNavigate();

    return (
        <Card sx={{
            borderRadius: '12px',
            border: '1px solid rgba(15, 23, 42, 0.05)',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.02)',
            transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: 'rgba(91, 79, 207, 0.15)',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
            },
        }}>
            <Box sx={{ pt: '100%', position: 'relative', bgcolor: '#FAFBFC' }}>
                <Box
                    component="img"
                    alt={product.productName}
                    src={product.productImage}
                    sx={{
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        margin: 'auto',
                        width: '90%',
                        height: '90%',
                        objectFit: 'contain',
                        position: 'absolute',
                        padding: 1.5,
                    }}
                />
            </Box>

            <Stack spacing={2} sx={{ p: 3, cursor: "pointer" }}>
                <Link
                    color="inherit"
                    underline="none"
                    onClick={() => navigate("/order/view/" + product._id)}
                    sx={{ 
                        fontWeight: 600,
                        fontFamily: '"Montserrat", sans-serif',
                        fontSize: '0.9375rem',
                        color: '#0F172A',
                        lineHeight: 1.4,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textHighlight: 'none',
                        textDecoration: 'none',
                        textOverflow: 'ellipsis',
                        display: 'block',
                        '&:hover': {
                            color: '#5B4FCF'
                        }
                    }}
                >
                    {product.productName}
                </Link>

                <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" sx={{ color: '#94A3B8', textDecoration: 'line-through', fontFamily: '"Poppins", sans-serif' }}>
                        {product.price && product.price.mrp}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A', fontFamily: '"Poppins", sans-serif' }}>
                        ₹{product.price && product.price.cost}
                    </Typography>
                </Stack>
            </Stack>
        </Card >
    );
}

ProductCard.propTypes = {
    product: PropTypes.object,
};

export default ProductCard