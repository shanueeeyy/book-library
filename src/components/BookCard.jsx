// src/components/BookCard.jsx

import React from 'react';
import './BookCard.css'; // Assuming you create a separate CSS file for styling

const BookCard = ({ title, author, genre, year, description }) => {
  return (
    <div className="book-card">
      <h3 className="book-title">{title}</h3>
      <p className="book-author">By: **{author}**</p>
      
      <div className="book-details">
        <span className="book-genre">Genre: {genre}</span>
        <span className="book-year">Published: {year}</span>
      </div>

      <p className="book-description">{description}</p>
    </div>
  );
};

export default BookCard;