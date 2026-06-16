import React, { useState, useEffect } from 'react';
import '../styles/Flashcard.css';

const Flashcard = ({ card, onLearned, learned = false }) => {
  const [isReviewed, setIsReviewed] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    // Optionally remember reviewed cards in localStorage or state (not implemented here)
  }, [card.id]);

  const toggleReviewed = (e) => {
    e.stopPropagation();
    setIsReviewed(prev => !prev);
    if (typeof onLearned === 'function') {
      onLearned(card.id);
    }
  };

  const toggleFlip = () => setIsFlipped(!isFlipped);

  return (
    <div
      className={`flashcard-container${learned ? ' learned' : ''}`}
      onClick={toggleFlip}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => { if (e.key === 'Enter') toggleFlip(); }}
      aria-pressed={isFlipped}
      aria-label={isFlipped ? 'Show question' : 'Show answer'}
    >
      <div className={`flashcard${isFlipped ? ' flipped' : ''}`}>
        <div className="flashcard-front">
          <div className="flashcard-header" style={{justifyContent: 'flex-end'}}>
            <button
              className={`review-btn${isReviewed ? ' reviewed' : ''}`}
              onClick={toggleReviewed}
              aria-pressed={isReviewed}
              title={isReviewed ? 'Marked as Reviewed' : 'Mark as Reviewed'}
            >
              {isReviewed ? '✓ Reviewed' : 'Mark Reviewed'}
            </button>
          </div>
          <div className="flashcard-content">
            <h3>{card.question}</h3>
          </div>
        </div>

        <div className="flashcard-back">
          <div className="flashcard-content">
            <p>{card.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
