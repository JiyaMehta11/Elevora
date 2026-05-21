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

export const RedButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #E11D48;
    color: white;
    margin-left: 4px;
    &:hover {
      background-color: #BE123C;
      box-shadow: 0 4px 12px rgba(225, 29, 72, 0.15);
    }
  }
`;

export const BlackButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #0F172A;
    color: white;
    margin-left: 4px;
    &:hover {
      background-color: #1E293B;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);
    }
  }
`;

export const DarkRedButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #BE123C;
    color: white;
    &:hover {
      background-color: #9F1239;
      box-shadow: 0 4px 12px rgba(190, 18, 60, 0.15);
    }
  }
`;

export const BlueButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #3B82F6;
    color: #fff;
    &:hover {
      background-color: #2563EB;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
    }
  }
`;

export const PurpleButton = styled(Button)`
  ${baseButton}
  && {
    background: linear-gradient(135deg, #4F46E5 0%, #6366F1 100%);
    color: #fff;
    &:hover {
      background: linear-gradient(135deg, #6366F1 0%, #818CF8 100%);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.18);
    }
  }
`;

export const LightPurpleButton = styled(Button)`
  ${baseButton}
  && {
    background: linear-gradient(135deg, #6366F1 0%, #818CF8 100%);
    color: #fff;
    &:hover {
      background: linear-gradient(135deg, #818CF8 0%, #9FA8FF 100%);
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.18);
    }
  }
`;

export const BasicButton = styled(Button)`
  ${baseButton}
  && {
    background: linear-gradient(135deg, #5B4FCF 0%, #7B6FE8 100%);
    color: #fff;
    &:hover {
      background: linear-gradient(135deg, #7B6FE8 0%, #9B8FFF 100%);
      box-shadow: 0 4px 12px rgba(91, 79, 207, 0.2);
    }
  }
`;

export const GreenButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #10B981;
    color: #fff;
    &:hover {
      background-color: #059669;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.15);
    }
  }
`;

export const BrownButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #78350F;
    color: white;
    &:hover {
      background-color: #92400E;
      box-shadow: 0 4px 12px rgba(120, 53, 15, 0.15);
    }
  }
`;

export const IndigoButton = styled(Button)`
  ${baseButton}
  && {
    background-color: #4F46E5;
    color: white;
    &:hover {
      background-color: #4338CA;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.15);
    }
  }
`;
