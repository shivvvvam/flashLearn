import React, { useState } from 'react';

const initialLocations = [
  { id: 1, name: "Library", emoji: "🏛️", times: 3 },
  { id: 2, name: "Coffee Shop", emoji: "☕", times: 2 },
  { id: 3, name: "Home Desk", emoji: "🧑‍💻", times: 5 }
];

const suggestedSpots = [
  { name: "Garden", emoji: "🌳", },
  { name: "Park", emoji: "🏞️", },
  { name: "Rooftop", emoji: "🌇", },
  { name: "Quiet Cafe", emoji: "🍵", },
];

function AnimatedStat({ label, value }) {
  const [display, setDisplay] = useState(0);
  React.useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    const duration = 1000;
    let startTimestamp = null;
    function step(timestamp) {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setDisplay(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(end);
    }
    requestAnimationFrame(step);
  }, [value]);
  return (
    <div style={{
      color: "#4caf50", fontWeight: "bold", fontSize: "2.1rem",
      margin: "0.5rem 0"
    }}>
      {display}
      <span style={{ fontSize: "1rem", marginLeft: "8px", color: "#333" }}>{label}</span>
    </div>
  );
}

const Location = () => {
  const [locations, setLocations] = useState(initialLocations);
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState(null);
  const [motivate, setMotivate] = useState("");

  function addSpot(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setLocations([...locations, {
      id: Date.now(),
      name: input,
      emoji: "📍",
      times: 0
    }]);
    setInput("");
    setMotivate("New spot added! Try it for your next study session 🚀");
    setTimeout(() => setMotivate(""), 2500);
  }

  function selectSpot(idx) {
    setSelected(idx);
    setMotivate(`You picked "${locations[idx].name}" – focus mode! 🌟`);
    setTimeout(() => setMotivate(""), 2000);
  }

  function markSession(idx) {
    setLocations(loc =>
      loc.map((locObj, i) => i === idx ? { ...locObj, times: locObj.times + 1 } : locObj)
    );
    setMotivate(`Session recorded at "${locations[idx].name}" 🎯`);
    setTimeout(() => setMotivate(""), 2000);
  }

  function deleteSpot(idx) {
    setLocations(loc => loc.filter((_, i) => i !== idx));
    setSelected(null);
    setMotivate("Spot removed. Find new vibes! 💡");
    setTimeout(() => setMotivate(""), 2000);
  }

  return (
    <div className="location-page" style={{ minHeight: "520px", position: "relative" }}>
      <h2>
        <span role="img" aria-label="location" style={{ marginRight: '8px' }}>📍</span>
        Learning Locations
      </h2>
      <p style={{ marginBottom: "1.2rem" }}>Track where you study most effectively!</p>

      <AnimatedStat label="Total Study Spots" value={locations.length} />
      <AnimatedStat label="Top Sessions" value={Math.max(...locations.map(l => l.times))} />

      <div style={{
        margin: "1.5rem 0 1rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
        gap: "0.8rem"
      }}>
        {locations.map((loc, idx) => (
          <div
            key={loc.id}
            className="card"
            onClick={() => selectSpot(idx)}
            style={{
              cursor: "pointer",
              background: selected === idx ? "#dbeafe" : "#e7fceb",
              border: selected === idx ? "2.5px solid #4caf50" : "1.5px solid #bee5d3",
              borderRadius: "13px",
              padding: "1rem .7rem",
              boxShadow: selected === idx ?
                "0 2px 8px rgba(44, 203, 112,0.24)" : "0 1px 3px rgba(60,186,146,0.04)",
              transition: "all 0.22s",
              position: "relative"
            }}
          >
            <div style={{ fontSize: "2.1rem", marginBottom: ".5rem" }}>{loc.emoji}</div>
            <div style={{ fontWeight: "600", marginBottom: ".3rem" }}>{loc.name}</div>
            <div style={{
              fontSize: "1rem", color: "#4caf50", fontWeight: "500"
            }}>
              Sessions: {loc.times}
            </div>
            <div style={{
              position: "absolute",
              top: 8, right: 10, fontSize: "1.1rem", cursor: "pointer"
            }}>
              <span onClick={e => { e.stopPropagation(); markSession(idx); }} role="img" aria-label="confirm">✅</span>
              <span onClick={e => { e.stopPropagation(); deleteSpot(idx); }} role="img" aria-label="delete" style={{ marginLeft: 12, color: "#d32f2f" }}>🗑️</span>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={addSpot} style={{
        margin: "1.7rem 0 .7rem",
        display: "flex", gap: ".7rem", justifyContent: "center"
      }}>
        <input
          placeholder="Add a spot e.g. Balcony"
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{
            padding: ".6rem .9rem",
            borderRadius: "11px", fontSize: "1rem",
            border: "1.5px solid #a0e7c3",
            flex: "2"
          }} />
        <button type="submit" style={{
          background: "#4caf50",
          color: "white",
          border: "none", borderRadius: "10px",
          fontWeight: "bold", padding: ".6rem 1.2rem",
          cursor: "pointer", fontSize: "1rem", boxShadow: "0 2px 8px rgba(44,203,112,0.06)"
        }}>Add</button>
      </form>

      <div style={{
        margin: "1.2rem 0", fontWeight: "bold", color: "#4caf50", fontSize: "1.16rem"
      }}>
        "Find your best spot and boost your learning!"
      </div>

      {motivate && (
        <div style={{
          position: "absolute", bottom: 15, left: "50%", transform: "translateX(-50%)",
          background: "#fff7e7", color: "#2946d3", padding: "0.9rem 1.7rem",
          borderRadius: "14px", boxShadow: "0 1.5px 7px rgba(44,203,112,0.14)",
          fontWeight: "bold", fontSize: "1.08rem", zIndex: 111
        }}>
          {motivate}
        </div>
      )}

      <div style={{
        marginTop: "2rem", opacity: ".82",
        fontSize: ".97rem", color: "#888"
      }}>
        Suggested Study Spots:
        <div style={{
          display: "flex", gap: ".55rem", marginTop: ".6rem", flexWrap: "wrap"
        }}>
          {suggestedSpots.map((s, i) =>
            <span key={i} style={{
              background: "#f3fbff",
              color: "#34a98e",
              padding: "0.45rem 1rem",
              borderRadius: "10px",
              fontWeight: "500", fontSize: "1rem"
            }}>{s.emoji} {s.name}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Location;
