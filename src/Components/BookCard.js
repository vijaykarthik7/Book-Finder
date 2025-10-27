import React from "react";
import "./BookCard.css";

function BookCard({ book, onAdd }) {
  return (
    <div className="book-card">
      <img
        src={book.image}
        alt={book.title}
        className="book-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/150x220?text=No+Image";
        }}
      />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <button className="add-btn" onClick={onAdd}>
        ❤️ Add to List
      </button>
    </div>
  );
}

export default BookCard;
