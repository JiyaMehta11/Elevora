import styled from 'styled-components';
import { Button } from '@mui/material';

const baseButton = `
  && {
    border-radius: 10px;
    text-transform: none;
    font-weight: 600;
    letter-spacing: 0.02em;
    box-shadow: none;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
`;

// 1. BlueButton -> Main Action (using our primary brand #5B4FCF)
export const BlueButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #5B4FCF;
    color: #ffffff;
    &:hover {
      background-color: #4338A8;
      box-shadow: 0 4px 12px rgba(91, 79, 207, 0.15);
    }
  }
`;

// 2. GreenButton -> Success / Confirm
export const GreenButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #10B981;
    color: #ffffff;
    &:hover {
      background-color: #059669;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.15);
    }
  }
`;

// 3. IndigoButton -> Secondary / Alternate Action (using our light secondary brand #7B6FE8)
export const IndigoButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #7B6FE8;
    color: #ffffff;
    &:hover {
      background-color: #5B4FCF;
      box-shadow: 0 4px 12px rgba(123, 111, 232, 0.15);
    }
  }
`;

// Destructive Action (Rose/Red color mapping to #EF4444 for clean modern visuals)
export const RedButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #EF4444;
    color: #ffffff;
    margin-left: 4px;
    &:hover {
      background-color: #DC2626;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
    }
  }
`;

export const DarkRedButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #EF4444;
    color: #ffffff;
    &:hover {
      background-color: #DC2626;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
    }
  }
`;

// Backward Compatibility Aliases (to prevent build crashes while ensuring visual consistency)
export const BasicButton = BlueButton;
export const BlackButton = IndigoButton;
export const PurpleButton = BlueButton;
export const LightPurpleButton = IndigoButton;
export const BrownButton = IndigoButton;
