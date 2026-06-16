import React, { useState, useEffect, useRef } from 'react';
import flashcardsData from '../data/flashcards';

const Home = () => {
  // Flashcards state (must be defined for all references below)
  const sampleCards = [
    { id: 1, question: 'What is React?', answer: 'A JavaScript library for building user interfaces', category: 'Web' },
    { id: 2, question: 'What is JSX?', answer: 'A syntax extension for JavaScript', category: 'Web' },
    { id: 3, question: 'What is useState?', answer: 'A React hook for state management', category: 'React' },
    { id: 4, question: 'What is the capital of France?', answer: 'Paris', category: 'General' },
    { id: 5, question: '2 + 2 = ?', answer: '4', category: 'Math' }
  ];
  const [flashcards, setFlashcards] = useState(() => {
    const saved = localStorage.getItem('flashlearn_cards');
    if (saved) {
      const all = JSON.parse(saved);
      return all.length > 0 ? all : sampleCards;
    }
    return sampleCards;
  });
  // Move flashcards state to top so it's initialized before use
  // (Removed duplicate flashcards state declaration)

  // Quiz mode state
  const [quizMode, setQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizInput, setQuizInput] = useState('');
  const [quizFinished, setQuizFinished] = useState(false);

  // Card filtering logic
  const [filterCategory, setFilterCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('flashlearn_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  // Get unique categories
  const categories = ['All', ...Array.from(new Set(flashcards.map(card => card.category || 'General'))).filter(Boolean)];

  // Filter, search, and sort cards
  let filteredCards = filterCategory === 'All' ? flashcards : flashcards.filter(card => card.category === filterCategory);
  if (search.trim()) {
    filteredCards = filteredCards.filter(card =>
      card.question.toLowerCase().includes(search.toLowerCase()) ||
      card.answer.toLowerCase().includes(search.toLowerCase())
    );
  }
  if (sortBy === 'date') {
    filteredCards = [...filteredCards].sort((a, b) => b.id - a.id);
  } else if (sortBy === 'category') {
    filteredCards = [...filteredCards].sort((a, b) => (a.category || '').localeCompare(b.category || ''));
  } else if (sortBy === 'favorite') {
    filteredCards = [...filteredCards].sort((a, b) => (favorites.includes(b.id) ? 1 : -1) - (favorites.includes(a.id) ? 1 : -1));
  }

  // Quiz functions (now filteredCards is always defined)
  const startQuiz = () => {
    setQuizMode(true);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswers([]);
    setQuizInput('');
    setQuizFinished(false);
  };

  const submitQuizAnswer = () => {
    if (!filteredCards[quizIndex]) return;
    const currentCard = filteredCards[quizIndex];
    const correct = quizInput.trim().toLowerCase() === (currentCard?.answer || '').trim().toLowerCase();
    setQuizAnswers(prev => [...prev, { question: currentCard.question, userAnswer: quizInput, correctAnswer: currentCard.answer, correct }]);
    if (correct) setQuizScore(s => s + 1);
    setQuizInput('');
    if (quizIndex + 1 < filteredCards.length) {
      setQuizIndex(i => i + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const exitQuiz = () => {
    setQuizMode(false);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswers([]);
    setQuizInput('');
    setQuizFinished(false);
  };

  // (Removed duplicate flashcards state declaration)
  // Persist flashcards to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('flashlearn_cards', JSON.stringify(flashcards));
  }, [flashcards]);
  const [form, setForm] = useState({ question: '', answer: '', category: '' });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ question: '', answer: '', category: '' });
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('success');
  const [lastDeleted, setLastDeleted] = useState(null);
  const [learned, setLearned] = useState([]);
  // Persist favorites
  useEffect(() => {
    localStorage.setItem('flashlearn_favorites', JSON.stringify(favorites));
  }, [favorites]);
  const handleFavoriteToggle = id => {
    setFavorites(favs => favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]);
  };

  // Clear all flashcards
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all flashcards?')) {
      setFlashcards([]);
      setMessage('All flashcards cleared.');
      setMessageType('success');
    }
  };

  // Info section
  const info = ( 
    <div className="home-info" style={{marginBottom: '2rem', textAlign: 'center', background: 'linear-gradient(90deg,#e0f7fa 60%,#fff 100%)', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: '2rem 1rem'}}>
      <h2 style={{fontSize: '2rem', color: '#171f78ca', marginBottom: 8}}>Welcome to <span style={{color:'#171f78ca'}}>FlashLearn</span>!</h2>
      <p style={{fontSize: '1.15rem', color: '#0e68a1a7'}}>Create, edit, and manage your own flashcards.<br/>Organize by category and keep your learning fresh!</p>
    </div>
  );

  // Create card
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleCreate = e => {
    e.preventDefault();
    if (!form.question || !form.answer) {
      setMessage('Please fill in both question and answer.');
      setMessageType('error');
      return;
    }
    setFlashcards([...flashcards, {
      id: Date.now(),
      question: form.question,
      answer: form.answer,
      category: form.category || 'General'
    }]);
    setForm({ question: '', answer: '', category: '' });
    setMessage('Flashcard added successfully!');
    setMessageType('success');
  };

  // Edit card
  const startEdit = card => {
    setEditId(card.id);
    setEditForm({ question: card.question, answer: card.answer, category: card.category });
  };
  const handleEditChange = e => setEditForm({ ...editForm, [e.target.name]: e.target.value });
  const handleEditSave = id => {
    if (!editForm.question || !editForm.answer) {
      setMessage('Please fill in both question and answer.');
      setMessageType('error');
      return;
    }
    setFlashcards(flashcards.map(card => card.id === id ? { ...card, ...editForm } : card));
    setEditId(null);
    setMessage('Flashcard updated successfully!');
    setMessageType('success');
  };
  const handleDelete = id => {
    const deleted = flashcards.find(card => card.id === id);
    setLastDeleted(deleted);
    setFlashcards(flashcards.filter(card => card.id !== id));
    setMessage('Flashcard deleted.');
    setMessageType('success');
  };

  const handleUndoDelete = () => {
    if (lastDeleted) {
      setFlashcards([...flashcards, lastDeleted]);
      setMessage('Flashcard restored!');
      setMessageType('success');
      setLastDeleted(null);
    }
  };

  const handleLearnedToggle = id => {
    setLearned(l => l.includes(id) ? l.filter(i => i !== id) : [...l, id]);
  };

  // Card list UI

  // ...existing code...

  const cardList = (
    <div className="card-list" style={{maxWidth: 700, margin: '2rem auto'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,gap:8,flexWrap:'wrap'}}>
        <h3 style={{fontSize: '2.4rem', color: '#2b0606ff'}}>Your Flashcards</h3>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{padding:'8px',borderRadius:8,border:'1px solid #2196f3',fontWeight:'bold',fontSize:'1rem'}}>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." style={{padding:'8px',borderRadius:8,border:'1px solid #ddd',fontSize:'1rem',width:120}} />
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{padding:'8px',borderRadius:8,border:'1px solid #2196f3',fontWeight:'bold',fontSize:'1rem'}}>
            <option value="date">Sort by Date</option>
            <option value="category">Sort by Category</option>
            <option value="favorite">Sort by Favorite</option>
          </select>
          {/* Export/Import buttons removed */}
          <button onClick={handleClearAll} style={{padding:'7px 14px',borderRadius:10,background:'#f44336',color:'#fff',border:'none',fontWeight:'bold'}}>Clear All</button>
          <button onClick={startQuiz} disabled={filteredCards.length === 0 || quizMode} style={{padding:'7px 14px',borderRadius:10,background:'#2196f3',color:'#fff',border:'none',fontWeight:'bold'}}>Quiz Mode</button>
        </div>
      </div>
      {/* Quiz Mode UI */}
      {quizMode ? (
        <div style={{background:'#e3f2fd',borderRadius:16,padding:24,boxShadow:'0 2px 8px rgba(33,150,243,0.08)',marginBottom:24}}>
          <h3 style={{color:'#2196f3',marginBottom:12}}>Quiz Mode</h3>
          {!quizFinished ? (
            <>
              <div style={{fontSize:'1.15rem',fontWeight:'bold',marginBottom:10}}>
                Q{quizIndex+1}: {filteredCards[quizIndex]?.question}
              </div>
              <input
                type="text"
                value={quizInput}
                onChange={e => setQuizInput(e.target.value)}
                placeholder="Type your answer..."
                style={{padding:'10px',borderRadius:10,border:'1px solid #2196f3',fontSize:'1rem',marginBottom:10,width:'100%'}}
                onKeyDown={e => {if(e.key==='Enter'){e.preventDefault();submitQuizAnswer();}}}
              />
              <button onClick={submitQuizAnswer} style={{padding:'8px 18px',borderRadius:10,background:'#4caf50',color:'#fff',border:'none',fontWeight:'bold',marginRight:10}}>Submit</button>
              <button onClick={exitQuiz} style={{padding:'8px 18px',borderRadius:10,background:'#ddd',border:'none',fontWeight:'bold'}}>Exit Quiz</button>
              <div style={{marginTop:16,fontSize:'1rem',color:'#2196f3'}}>Progress: {quizIndex+1}/{filteredCards.length}</div>
            </>
          ) : (
            <>
              <div style={{fontSize:'1.18rem',fontWeight:'bold',color:'#4caf50',marginBottom:10}}>Quiz Finished!</div>
              <div style={{fontSize:'1.1rem',marginBottom:10}}>Score: {quizScore} / {filteredCards.length}</div>
              <ul style={{listStyle:'none',padding:0}}>
                {quizAnswers.map((ans,i) => (
                  <li key={i} style={{marginBottom:8,padding:8,borderRadius:8,background:ans.correct?'#c8e6c9':'#ffcdd2',color:ans.correct?'#388e3c':'#c62828'}}>
                    <strong>Q{i+1}:</strong> {ans.question}<br/>
                    <strong>Your answer:</strong> {ans.userAnswer}<br/>
                    <strong>Correct answer:</strong> {ans.correctAnswer}
                  </li>
                ))}
              </ul>
              <button onClick={exitQuiz} style={{padding:'8px 18px',borderRadius:10,background:'#2196f3',color:'#fff',border:'none',fontWeight:'bold'}}>Exit Quiz</button>
            </>
          )}
        </div>
      ) : null}
      {/* ...existing code... */}
      {filteredCards.length === 0 ? <p style={{textAlign:'center'}}>No cards yet.</p> : (
        <ul style={{listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem'}}>
          {filteredCards.map(card => (
            <li key={card.id} className="card-item" style={{background: learned.includes(card.id) ? 'linear-gradient(135deg,#e0f7fa 60%,#c8e6c9 100%)' : 'linear-gradient(135deg,#fff 60%,#e0f7fa 100%)', borderRadius: 16, boxShadow: learned.includes(card.id) ? '0 4px 16px rgba(76,175,80,0.15)' : '0 4px 16px rgba(54, 6, 88, 0.1)', padding: 20, display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', transition: 'box-shadow 0.3s, transform 0.3s', animation: 'fadeInScale 0.5s'}}>
              {editId === card.id ? (
                <form onSubmit={e => {e.preventDefault(); handleEditSave(card.id);}} style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                  <input name="question" value={editForm.question} onChange={handleEditChange} placeholder="Question" required style={{padding: '10px', borderRadius: 10, border: '1px solid #ddd', fontSize: '1rem'}} />
                  <input name="answer" value={editForm.answer} onChange={handleEditChange} placeholder="Answer" required style={{padding: '10px', borderRadius: 10, border: '1px solid #ddd', fontSize: '1rem'}} />
                  <input name="category" value={editForm.category} onChange={handleEditChange} placeholder="Category" style={{padding: '10px', borderRadius: 10, border: '1px solid #ddd', fontSize: '1rem'}} />
                  <div style={{display: 'flex', gap: 10, justifyContent: 'flex-end'}}>
                    <button type="submit" style={{padding: '8px 18px', borderRadius: 10, background: '#4caf50', color: '#fff', border: 'none', fontWeight: 'bold'}}>Save</button>
                    <button type="button" onClick={() => setEditId(null)} style={{padding: '8px 18px', borderRadius: 10, background: '#ddd', border: 'none', fontWeight: 'bold'}}>Cancel</button>
                  </div>
                </form>
              ) : (
                <>
                  <div style={{fontWeight: 'bold', fontSize: '1.15rem', color: '#333', marginBottom: 4}}>{card.question}</div>
                  <div style={{color: '#4caf50', fontSize: '1.08rem', marginBottom: 2}}>{card.answer}</div>
                  <div style={{fontSize: '0.98rem', color: '#888', marginBottom: 6}}>Category: <span style={{color:'#2196f3'}}>{card.category}</span></div>
                  <div style={{display: 'flex', gap: 10, marginTop: 8, justifyContent: 'flex-end', flexWrap:'wrap'}}>
                    <button onClick={() => startEdit(card)} style={{padding: '7px 14px', borderRadius: 10, background: '#2196f3', color: '#fff', border: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(33,150,243,0.08)', transition: 'background 0.2s'}}>Edit</button>
                    <button onClick={() => handleDelete(card.id)} style={{padding: '7px 14px', borderRadius: 10, background: '#f44336', color: '#fff', border: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(244,67,54,0.08)', transition: 'background 0.2s'}}>Delete</button>
                    <button onClick={() => handleLearnedToggle(card.id)} style={{padding: '7px 14px', borderRadius: 10, background: learned.includes(card.id) ? '#4caf50' : '#ffd600', color: learned.includes(card.id) ? '#fff' : '#333', border: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(76,175,80,0.08)', transition: 'background 0.2s'}}>{learned.includes(card.id) ? 'Unmark Learned' : 'Mark Learned'}</button>
                    <button onClick={() => handleFavoriteToggle(card.id)} style={{padding: '7px 14px', borderRadius: 10, background: favorites.includes(card.id) ? '#ff9800' : '#fffde7', color: favorites.includes(card.id) ? '#fff' : '#333', border: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(255,152,0,0.08)', transition: 'background 0.2s'}}>{favorites.includes(card.id) ? 'Unfavorite' : 'Favorite'}</button>
                  </div>
                </>
              )}
              <span style={{position:'absolute',top:10,right:16,fontSize:'1.3rem',color:'#ffd600'}}>📝</span>
              {favorites.includes(card.id) && <span style={{position:'absolute',top:10,left:16,fontSize:'1.3rem',color:'#ff9800'}}>★</span>}
            </li>
          ))}
        </ul>
      )}
      {lastDeleted && (
        <div style={{marginTop:16,textAlign:'center'}}>
          <button onClick={handleUndoDelete} style={{padding:'8px 22px',borderRadius:10,background:'#2196f3',color:'#fff',border:'none',fontWeight:'bold',boxShadow:'0 2px 8px rgba(33,150,243,0.08)',fontSize:'1rem'}}>Undo Delete</button>
        </div>
      )}
    </div>
  );

  // Create card form UI
  const createForm = (
    <form onSubmit={handleCreate} className="create-card-form" style={{maxWidth: 420, margin: '2rem auto', background: 'linear-gradient(135deg,#e0f7fa 80%,#fff 100%)', borderRadius: 16, boxShadow: '0 4px 16px rgba(0,0,0,0.10)', padding: 28, display: 'flex', flexDirection: 'column', gap: 16}}>
      <h3 style={{marginBottom: 8, color:'#2196f3', fontSize:'1.18rem'}}>Create a New Flashcard</h3>
      <input name="question" value={form.question} onChange={handleChange} placeholder="Question" required style={{padding: '12px', borderRadius: 10, border: '1.5px solid #ddd', fontSize:'1rem'}} />
      <input name="answer" value={form.answer} onChange={handleChange} placeholder="Answer" required style={{padding: '12px', borderRadius: 10, border: '1.5px solid #ddd', fontSize:'1rem'}} />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category (optional)" style={{padding: '12px', borderRadius: 10, border: '1.5px solid #ddd', fontSize:'1rem'}} />
      <button type="submit" style={{padding: '12px 0', borderRadius: 10, background: 'linear-gradient(90deg,#4caf50 60%,#2196f3 100%)', color: '#fff', border: 'none', fontWeight: 'bold', fontSize:'1.08rem', boxShadow:'0 2px 8px rgba(76,175,80,0.08)'}}>Add Card</button>
    </form>
  );

  return (
    <div className="home">
      {info}
      {message && (
        <div style={{
          maxWidth: 420,
          margin: '0 auto 1rem',
          padding: '12px',
          borderRadius: 10,
          background: messageType === 'success' ? '#e0f7fa' : '#ffebee',
          color: messageType === 'success' ? '#00796b' : '#c62828',
          fontWeight: 'bold',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          animation: 'fadeInScale 0.5s'
        }}>
          {message}
        </div>
      )}
      {createForm}
      {cardList}
    </div>
  );
};

export default Home;