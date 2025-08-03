import React from 'react';
import styled from 'styled-components';

interface CardProps {
  title: string;
  content: string;
}

const CardWrapper = styled.div`
  background-color: #fff;
  color: #000;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  max-width: 400px;
  transition: all 0.3s ease-in-out;
`;

const CardTitle = styled.h2`
  margin: 0 0 10px;
  font-size: 1.4rem;
`;

const CardContent = styled.p`
  font-size: 1rem;
  margin: 0;
`;

const Card: React.FC<CardProps> = ({ title, content }) => {
  return (
    <CardWrapper>
      <CardTitle>{title}</CardTitle>
      <CardContent>{content}</CardContent>
    </CardWrapper>
  );
};

export default Card;
