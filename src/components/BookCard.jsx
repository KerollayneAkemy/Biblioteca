import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import './BookCard.css';

const BookCard = ({ book }) => {
  return (
    <Link to={`/leitor/${book.id}`} className="book-card glass-panel">
      <div className="book-card-content">
        <span className="book-genre">{book.genre}</span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <div className="book-footer">
          <span className="book-year">{book.year}</span>
          <div className="read-icon">
            <BookOpen size={18} />
            <span>Ler</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
