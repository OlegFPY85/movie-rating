import React from 'react';
import Star from '../Star/Star';

export interface StarsProps {
  count?: number;
}

const Stars: React.FC<StarsProps> = ({ count = 0 }) => {
  if (typeof count !== 'number' || count < 1 || count > 5 || !Number.isInteger(count)) {
    return null;
  }

  const stars = Array.from({ length: count }, (_, index) => (
    <li key={index}>
      <Star />
    </li>
  ));

  return (
    <ul className="card-body-stars u-clearfix" data-testid="stars-list">
      {stars}
    </ul>
  );
};

export default Stars;