import React from "react";
import "./Home.css";

function List({ list, onRemove }) {
  return (
    <div className="list-container">
        <div className="h1"><h2>❤️Liked Books</h2></div>
      
      {list.length === 0 ? (
        <p>No liked books yet.</p>
      ) : (
        <div className="list-grid">
          {list.map((book) => (
            <div key={book.id} className="list-item">
              <img src={book.image} alt={book.title} />
              <h4>{book.title}</h4>
              <p>{book.author}</p>
              <button onClick={() => onRemove(book.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default List;
