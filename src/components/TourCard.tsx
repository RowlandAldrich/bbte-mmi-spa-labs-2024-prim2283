import React from 'react';

interface TourCardProps {
  id: number;
  name: string;
  startPlace: string;
  endPlace: string;
  startTime: string;
  price: number;
  onClick: () => void;
}

function TourCard({ id, name, startPlace, endPlace, startTime, price, onClick }: TourCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-id={id}
      style={{
        display: 'block',
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        margin: '8px 0',
        cursor: 'pointer',
        transition: '0.3s ease',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        backgroundColor: 'white',
        textAlign: 'left',
      }}
    >
      <h2>{name}</h2>
      <p>
        <strong>From:</strong> {startPlace} <br />
        <strong>To:</strong> {endPlace} <br />
        <strong>Start Time:</strong> {new Date(startTime).toLocaleString()} <br />
        <strong>Price:</strong> ${price}
      </p>
    </button>
  );
}
export default TourCard;
