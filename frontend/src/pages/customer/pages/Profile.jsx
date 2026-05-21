import React from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import { Paper, Typography, Avatar, Container } from '@mui/material';
import ShippingPage from '../components/ShippingPage';

const Profile = () => {
  const { currentUser } = useSelector(state => state.user);

  return (
    <React.Fragment>
      <ProfileContainer>
        <ProfileHeader elevation={3}>
          <ProfileAvatar>
            <h1>
              {currentUser ? currentUser.name[0].toUpperCase() : ''}
            </h1>
          </ProfileAvatar>
          <ProfileName variant="h4">
            {currentUser ? currentUser.name : ''}
          </ProfileName>
          <ProfileText variant="h6">
            Email : {currentUser ? currentUser.email : ''}
          </ProfileText>
          <ProfileText variant="h6">
            Role : {currentUser ? currentUser.role : ''}
          </ProfileText>
        </ProfileHeader>
      </ProfileContainer>
      <Container component="main" maxWidth="sm" sx={{ mb: 4 }}>
        <ProfileHeader variant="outlined" sx={{ my: { xs: 3, md: 6 }, p: { xs: 2, md: 3 } }}>
          <ShippingPage profile="Profile" />
        </ProfileHeader>
      </Container>
    </React.Fragment>
  );
};

export default Profile;

const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 20px 20px;
  background: linear-gradient(180deg, rgba(91, 79, 207, 0.08) 0%, transparent 100%);
`;

const ProfileHeader = styled(Paper)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
  background-color: #FFFFFF;
  border-radius: 20px;
  border: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow: 0 4px 24px rgba(15, 23, 42, 0.08);
  width: 100%;
  max-width: 480px;
`;

const ProfileAvatar = styled(Avatar)`
  width: 80px !important;
  height: 80px !important;
  font-size: 2rem;
  background: linear-gradient(135deg, #5B4FCF 0%, #EC4899 100%);
  margin-bottom: 16px;
`;

const ProfileName = styled(Typography)`
  padding: 8px 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  color: #0F172A;
`;

const ProfileText = styled(Typography)`
  margin-bottom: 8px;
  color: #64748B;
`;