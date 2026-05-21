import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Typography } from '@mui/material';

import { forwardRef } from 'react';
import { Icon } from '@iconify/react';
import CountUp from 'react-countup';

const SalesCard = ({ title, total, subtitle, color = 'primary', icon, onClick, prefix }) => {
    const isClickable = !!onClick;

    return (
        <Card
            onClick={onClick}
            sx={{
                p: 3,
                borderRadius: 4,
                border: '1px solid rgba(15, 23, 42, 0.06)',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)',
                backgroundColor: '#FFFFFF',
                cursor: isClickable ? 'pointer' : 'default',
                transition: 'transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.22s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.22s ease',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                    transform: isClickable ? 'translateY(-4px)' : 'none',
                    boxShadow: isClickable ? '0 10px 24px rgba(15, 23, 42, 0.06)' : '0 4px 12px rgba(15, 23, 42, 0.03)',
                    borderColor: (theme) => isClickable ? alpha(theme.palette[color].main, 0.24) : 'rgba(15, 23, 42, 0.06)',
                },
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {title}
                </Typography>
                {icon && (
                    <StyledIcon
                        sx={{
                            color: (theme) => theme.palette[color].main,
                            backgroundColor: (theme) => alpha(theme.palette[color].main, 0.08),
                        }}
                    >
                        <Iconify icon={icon} width={22} height={22} />
                    </StyledIcon>
                )}
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5, display: 'flex', alignItems: 'baseline' }}>
                    {prefix && (
                        <Box component="span" sx={{ fontSize: '1.75rem', fontWeight: 600, color: 'text.secondary', mr: 0.5 }}>
                            {prefix}
                        </Box>
                    )}
                    <Data start={0} end={total} duration={2} separator="," />
                </Typography>
                
                {subtitle && (
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {subtitle}
                    </Typography>
                )}
            </Box>
        </Card>
    );
};

export default SalesCard;

const Iconify = forwardRef(({ icon, width = 20, sx, ...other }, ref) => (
    <Box ref={ref} component={Icon} icon={icon} sx={{ width, height: width, ...sx }} {...other} />
));

const Data = styled(CountUp)`
    margin: 0;
    font-family: 'Poppins', 'Montserrat', sans-serif;
    font-weight: 700;
    font-size: 2.25rem;
    line-height: 1.2;
    color: #0F172A;
`;

const StyledIcon = styled('div')(({ theme }) => ({
    display: 'flex',
    borderRadius: '12px',
    alignItems: 'center',
    width: theme.spacing(6),
    height: theme.spacing(6),
    justifyContent: 'center',
}));