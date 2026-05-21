import { InputBase, Box, styled } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { getSearchedProducts } from '../../../redux/userHandle';

const Search = () => {

    const navigate = useNavigate()

    const dispatch = useDispatch();

    const location = useLocation();

    const [searchTerm, setSearchTerm] = useState("")

    const handleSearch = () => {
        dispatch(getSearchedProducts("searchProduct", searchTerm));

        if (location.pathname !== "/ProductSearch") {
            navigate("/ProductSearch");
        }
    };

    return (
        <SearchContainer>
            <InputSearchBase
                placeholder="Search for products, brands and more"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        handleSearch();
                    }
                }}
            />
            <SearchIconWrapper onClick={handleSearch}>
                <SearchIcon />
            </SearchIconWrapper>
        </SearchContainer>
    )
}

const SearchContainer = styled(Box)`
  border-radius: 10px;
  margin-left: 16px;
  width: 42%;
  min-width: 250px;
  background-color: #F1F5F9;
  display: flex;
  align-items: center;
  border: 1px solid transparent;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  &:hover {
    background-color: #E2E8F0;
  }
  &:focus-within {
    background-color: #FFFFFF;
    border-color: #5B4FCF;
    box-shadow: 0 4px 12px rgba(91, 79, 207, 0.1);
  }
`;

const SearchIconWrapper = styled(Box)`
  margin-left: auto;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  border-radius: 0 10px 10px 0;
  cursor: pointer;
  color: #64748B;
  transition: color 0.15s ease;
  &:hover {
    color: #5B4FCF;
  }
`;

const InputSearchBase = styled(InputBase)`
  font-size: 0.875rem;
  font-family: 'Poppins', sans-serif;
  width: 100%;
  padding: 8px 16px;
  color: #0F172A;
`;

export default Search;