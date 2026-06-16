// src/components/TeamCard.jsx
import React from 'react';
import './TeamCard.css';

const TeamCard = ({ name, role, image, bio }) => (
  <div className="team-card">
    <img src={image} alt={`${name}`} className="team-image" />
    <h3>{name}</h3>
    <p className="team-role">{role}</p>
    <p className="team-bio">{bio}</p>
  </div>
);

export default TeamCard;