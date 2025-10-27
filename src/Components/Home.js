import React, { useState, useEffect } from "react";
import BookCard from "./BookCard";
import List from "./List";
import "./Home.css";

function Home() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [myList, setMyList] = useState(() => {
    const saved = localStorage.getItem("myReadingList");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("myReadingList", JSON.stringify(myList));
  }, [myList]);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      if (data.docs) {
        const formattedBooks = data.docs.map((book) => {
          let imageUrl = "https://placehold.co/150x220?text=No+Image";
          if (book.cover_i) {
            imageUrl = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
          } else if (book.isbn && book.isbn.length > 0) {
            imageUrl = `https://covers.openlibrary.org/b/isbn/${book.isbn[0]}-M.jpg`;
          } else if (book.oclc && book.oclc.length > 0) {
            imageUrl = `https://covers.openlibrary.org/b/oclc/${book.oclc[0]}-M.jpg`;
          } else if (book.lccn && book.lccn.length > 0) {
            imageUrl = `https://covers.openlibrary.org/b/lccn/${book.lccn[0]}-M.jpg`;
          }

          return {
            id: book.key,
            title: book.title || "Untitled",
            author: book.author_name ? book.author_name.join(", ") : "Unknown",
            image: imageUrl,
          };
        });

        setBooks(formattedBooks.slice(0, 20));
      }
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const addToList = (book) => {
    if (!myList.some((b) => b.id === book.id)) {
      setMyList([...myList, book]);
    }
  };

  const removeFromList = (id) => {
    setMyList(myList.filter((b) => b.id !== id));
  };

  return (
    <div className="home">
        <div className="h1"><h1 className="title">📚 Book Finder</h1></div>
      
      <form onSubmit={searchBooks}>
        <input
          type="text"
          placeholder="Search for a book..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
      <h2>Search Results</h2>
      <div className="book-list">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onAdd={() => addToList(book)} />
        ))}
      </div>
      <List list={myList} onRemove={removeFromList} />
    </div>
  );
}

export default Home;
