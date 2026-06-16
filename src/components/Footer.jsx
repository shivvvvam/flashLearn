import { useState, useEffect } from "react";

const defaultTips = [
  "Study a little every day",
  "Use spaced repetition",
  "Focus on understanding concepts",
  "Take breaks between sessions",
];

const Footer = () => {
  const [tips, setTips] = useState(() => {
    const saved = localStorage.getItem('flashlearn_tips');
    return saved ? JSON.parse(saved) : defaultTips;
  });
  const [votes, setVotes] = useState(() => {
    const saved = localStorage.getItem('flashlearn_tipvotes');
    return saved ? JSON.parse(saved) : Array(defaultTips.length).fill(0);
  });
  const [currentTip, setCurrentTip] = useState(0);
  const [showVote, setShowVote] = useState(false);
  const [newTip, setNewTip] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    localStorage.setItem('flashlearn_tips', JSON.stringify(tips));
    localStorage.setItem('flashlearn_tipvotes', JSON.stringify(votes));
  }, [tips, votes]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
      setShowVote(false);
    }, 5000);
    return () => clearInterval(interval);
  }, [tips.length]);

  const handlePrev = () => {
    setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length);
    setShowVote(false);
  };
  const handleNext = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length);
    setShowVote(false);
  };
  const handleVote = () => {
    setVotes(v => v.map((count, i) => i === currentTip ? count + 1 : count));
    setShowVote(true);
  };
  const handleAddTip = e => {
    e.preventDefault();
    if (newTip.trim().length < 5) return;
    setTips([...tips, newTip.trim()]);
    setVotes([...votes, 0]);
    setNewTip('');
    setShowAdd(false);
    setCurrentTip(tips.length); // show new tip
  };

  return (
    <footer className="footer" style={{
      background: 'linear-gradient(90deg,#2196f3 0%,#43e97b 100%)',
      color: '#fff',
      padding: '2rem 0 1rem',
      marginTop: '2rem',
      boxShadow: '0 -4px 24px rgba(33,150,243,0.12)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="footer-content" style={{maxWidth: 900, margin: '0 auto', textAlign: 'center'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16,flexWrap:'wrap',marginBottom:12}}>
          <button onClick={handlePrev} aria-label="Previous tip" style={{background:'none',border:'none',fontSize:'1.7rem',cursor:'pointer',color:'#fff',transition:'transform 0.2s'}}>
            <span role="img" aria-label="Previous">⏪</span>
          </button>
          <p className="tip" style={{margin:'0',fontWeight:'bold',fontSize:'1.18rem',transition:'color 0.3s',color:'#ffd600',letterSpacing:'0.5px'}}>
            <span style={{display:'inline-block',animation:'fadeInScale 0.5s'}}>💡 {tips[currentTip]}</span>
          </p>
          <button onClick={handleNext} aria-label="Next tip" style={{background:'none',border:'none',fontSize:'1.7rem',cursor:'pointer',color:'#fff',transition:'transform 0.2s'}}>
            <span role="img" aria-label="Next">⏩</span>
          </button>
          <button onClick={handleVote} aria-label="Vote for tip" style={{background:'none',border:'none',fontSize:'1.3rem',cursor:'pointer',color:'#ffd600',transition:'transform 0.2s'}}>
            <span role="img" aria-label="Vote">👍</span>
          </button>
          {showVote && <span style={{color:'#43e97b',fontWeight:'bold',fontSize:'1.08rem'}}>Thanks! ({votes[currentTip]})</span>}
        </div>
        <div style={{margin:'10px 0'}}>
          <button onClick={()=>setShowAdd(v=>!v)} style={{background:'none',border:'1.5px solid #ffd600',color:'#ffd600',borderRadius:8,padding:'6px 18px',fontWeight:'bold',cursor:'pointer',fontSize:'1rem',transition:'background 0.2s'}}>
            {showAdd ? 'Cancel' : 'Suggest a Tip'}
          </button>
          {showAdd && (
            <form onSubmit={handleAddTip} style={{display:'inline-flex',gap:8,marginLeft:12,verticalAlign:'middle'}}>
              <input value={newTip} onChange={e=>setNewTip(e.target.value)} placeholder="Your tip..." style={{padding:'8px',borderRadius:8,border:'1.5px solid #ffd600',fontSize:'1rem',width:180}} />
              <button type="submit" style={{background:'#ffd600',color:'#2196f3',border:'none',borderRadius:8,padding:'8px 16px',fontWeight:'bold',fontSize:'1rem',cursor:'pointer'}}>Add</button>
            </form>
          )}
        </div>
        <div className="social-links" style={{marginTop:10,display:'flex',gap:24,justifyContent:'center'}}>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" style={{fontSize:'2rem',color:'#fff',transition:'color 0.3s'}}>
            <i className="bi bi-twitter" style={{transition:'transform 0.3s'}}></i>
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{fontSize:'2rem',color:'#fff',transition:'color 0.3s'}}>
            <i className="bi bi-github" style={{transition:'transform 0.3s'}}></i>
          </a>
          <a href="mailto:contact@flashlearn.com" aria-label="Contact" style={{fontSize:'2rem',color:'#fff',transition:'color 0.3s'}}>
            <i className="bi bi-envelope" style={{transition:'transform 0.3s'}}></i>
          </a>
        </div>
        <p className="copyright" style={{marginTop:18,fontSize:'1rem',color:'#fffde7',letterSpacing:'0.5px'}}>
          © {new Date().getFullYear()} FlashLearn
        </p>
      </div>
      {/* Decorative animated wave */}
      <svg style={{position:'absolute',bottom:0,left:0,width:'100%',height:'40px'}} viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#fff" fillOpacity="0.12" d="M0,20 C480,60 960,-20 1440,20 L1440,40 L0,40 Z"></path>
      </svg>
    </footer>
  );
};

export default Footer;
