import { useEffect, useState } from 'react';
import { Box, CircularProgress, Stack, TextField } from '@mui/material';
import Popup from '../../../components/Popup';
import { BlueButton } from '../../../utils/buttonStyles';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userHandle';
import altImage from "../../../assets/altimg.png";
import styled from 'styled-components';

const AddProduct = () => {

  const dispatch = useDispatch();

  const { currentUser, status, response, error } = useSelector(state => state.user);

  const [productName, setProductName] = useState("");
  const [mrp, setMrp] = useState("");
  const [cost, setCost] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [productImage, setProductImage] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [tagline, setTagline] = useState("");

  const [quantity, setQuantity] = useState("");

const seller = currentUser?._id

  const [loader, setLoader] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const fields = {
  productName,
  price: {
    mrp: Number(mrp),
    cost: Number(cost),
    discountPercent: Number(discountPercent),
  },
    subcategory,
    productImage,
    category,
    description,
    tagline,
quantity: Number(quantity),
seller
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    console.log(fields);
    dispatch(addStuff("ProductCreate", fields));
  };

  useEffect(() => {
    if (status === "added") {
      setLoader(false);
      setShowPopup(true);
      setMessage("Done Successfully");
    } else if (status === 'failed') {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === 'error') {
      setLoader(false);
setMessage(error || "Something went wrong");      setShowPopup(true);
    }
  }, [status, response, error]);

  return (
    <>
      <Box
        sx={{
          flex: '1 1 auto',
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
          backgroundColor: '#F8FAFC',
          minHeight: '100%',
          py: 4
        }}
      >
        <Box
          sx={{
            maxWidth: 600,
            width: '100%',
            px: { xs: 3, md: 4 },
            py: 4,
            mx: 2,
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(15, 23, 42, 0.05)',
            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
          }}
        >
          <div>
            <TitleText>Add New Product</TitleText>
            <Stack spacing={1} sx={{ mb: 4, alignItems: 'center' }}>
              {
                productImage
                  ? <ProductImage src={productImage} alt="" />
                  : <ProductImage src={altImage} alt="" />
              }
            </Stack>
            <form onSubmit={submitHandler}>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Product Image URL"
                  value={productImage}
                  onChange={(event) => setProductImage(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Product Name"
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="MRP (₹)"
                  value={mrp}
                  onChange={(event) => setMrp(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="Cost (₹)"
                  value={cost}
                  onChange={(event) => setCost(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="Discount Percent (%)"
                  value={discountPercent}
                  onChange={(event) => setDiscountPercent(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="Available Stock"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Subcategory"
                  value={subcategory}
                  onChange={(event) => setSubcategory(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Tagline"
                  value={tagline}
                  onChange={(event) => setTagline(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Stack>
              <BlueButton
                fullWidth
                size="large"
                sx={{ mt: 4, py: 1.5 }}
                variant="contained"
                type="submit"
                disabled={loader}
              >
                {loader ? <CircularProgress size={24} color="inherit" /> : "Add Product"}
              </BlueButton>
            </form>
          </div>
        </Box>
      </Box>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </>
  );
};

export default AddProduct;

const TitleText = styled.h2`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: #0F172A;
  margin-bottom: 24px;
  text-align: center;
`;

const ProductImage = styled.img`
  width: 100%;
  max-width: 220px;
  height: 180px;
  object-fit: contain;
  margin: 0 auto;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.05);
  padding: 8px;
  background-color: #FAFBFC;
`;