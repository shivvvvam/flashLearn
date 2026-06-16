import React, { useState } from 'react';
import flashcards from '../data/flashcards';
import Flashcard from '../components/Flashcard';

const getCategories = cards => {
  const cats = {};
  cards.forEach(card => {
    const cat = card.category || 'General';
    if (!cats[cat]) cats[cat] = [];
    cats[cat].push(card);
  });
  return cats;
};

const AllCards = () => {
  const [search, setSearch] = useState('');
  const [learned, setLearned] = useState([]);

  const categories = getCategories(flashcards);

  const handleLearned = id => {
    setLearned(l =>
      l.includes(id) ? l.filter(i => i !== id) : [...l, id]
    );
  };

  const filteredCategories = Object.fromEntries(
    Object.entries(categories).map(([cat, cards]) => [
      cat,
      cards.filter(card =>
        card.question.toLowerCase().includes(search.toLowerCase()) ||
        card.answer.toLowerCase().includes(search.toLowerCase())
      ),
    ])
  );

  return (
    <div
      className="all-cards-page"
      style={{
        maxWidth: 1000,
        margin: '2rem auto',
        padding: '0 1rem',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          marginBottom: '1.5rem',
          color: '#2c3e50',
        }}
      >
        All Flashcards
      </h2>

      {/* Search input */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <input
          type="text"
          placeholder="Search cards..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: 20,
            border: '1px solid #bbb',
            width: '240px',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.3s',
          }}
          onFocus={e => (e.target.style.borderColor = '#4caf50')}
          onBlur={e => (e.target.style.borderColor = '#bbb')}
        />
      </div>

      {/* Flashcards grouped by category */}
      {Object.entries(filteredCategories).map(([cat, cards]) => (
        <section key={cat} style={{ marginTop: '2.5rem' }}>
          <h3
            style={{
              fontSize: '1.4rem',
              borderBottom: '2px solid #4caf50',
              paddingBottom: '6px',
              color: '#27ae60',
            }}
          >
            {cat}
          </h3>

          {cards.length === 0 ? (
            <p
              style={{
                marginTop: '1rem',
                color: '#7f8c8d',
                fontStyle: 'italic',
              }}
            >
              No cards found.
            </p>
          ) : (
            <div
              className="flashcard-grid"
              style={{ marginTop: '1rem' }}
            >
              {cards.map(card => (
                <Flashcard
                  key={card.id}
                  card={card}
                  learned={learned.includes(card.id)}
                  onLearned={handleLearned}
                />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
};

export default AllCards;
