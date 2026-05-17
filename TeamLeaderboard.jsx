import React, { useState, useEffect } from 'react';
import data from './data.json';
import './leaderboard.css';

const TeamLeaderboard = () => {
  const [teams, setTeams] = useState([]);
  const [expandedTeam, setExpandedTeam] = useState(null);

  // Map team IDs to their leader badge images
  const leaderImages = {
    red: '/Leadloyal.png',
    turquoise: '/Leadcommunity.png',
    yellowgreen: '/Leadaction.jpg',
    purple: '/Leadthink.png',
  };

  useEffect(() => {
    // Calculate total points for each team from games array
    const teamsWithPoints = data.teams.map(team => {
      const totalPoints = data.games.reduce((sum, game) => {
        const participant = game.participants.find(p => p.teamId === team.id);
        return sum + (participant ? participant.points : 0);
      }, 0);

      // Find last game for this team
      const lastGameParticipant = data.games
        .reverse()
        .find(game => game.participants.some(p => p.teamId === team.id));
      
      const lastGamePoints = lastGameParticipant
        ? lastGameParticipant.participants.find(p => p.teamId === team.id).points
        : 0;

      return {
        ...team,
        totalPoints,
        lastGamePoints,
        lastGameWeek: lastGameParticipant ? lastGameParticipant.week : null,
      };
    });

    // Sort by total points (descending)
    const sortedTeams = teamsWithPoints.sort((a, b) => b.totalPoints - a.totalPoints);
    setTeams(sortedTeams);
  }, []);

  const toggleExpand = (teamId) => {
    setExpandedTeam(expandedTeam === teamId ? null : teamId);
  };

  return (
    <div className="leaderboard-container">
      <div className="header">
        <h1 className="title">⚔️ PROPHET GAMES LEADERBOARD</h1>
        <p className="subtitle">Season {data.season} • Last Updated: {data.lastUpdate}</p>
        <p className="tagline">Weekly rankings • Points earned • Team dominance</p>
      </div>

      <div className="rankings-grid">
        {teams.map((team, rank) => (
          <div
            key={team.id}
            className={`team-card rank-${rank + 1}`}
            style={{
              borderTop: `4px solid ${team.color}`,
              backgroundColor: `${team.lightColor}08`,
            }}
          >
            <div className="card-top">
              <div className="rank-badge" style={{ backgroundColor: 'transparent', boxShadow: 'none' }}>
                <img 
                  src={leaderImages[team.id]} 
                  alt={`${team.leader} badge`}
                  className="leader-badge-image"
                />
              </div>

              <div className="team-header-info">
                <h2 className="team-name" style={{ color: team.color }}>
                  {team.shortName}
                </h2>
                <p className="team-type">{team.type}</p>
              </div>

              <div className="points-display" style={{ color: team.color }}>
                <div className="points-big">{team.totalPoints}</div>
                <div className="points-label">POINTS</div>
              </div>
            </div>

            <div className="leader-section" style={{ borderTop: `1px solid ${team.color}40` }}>
              <span className="leader-label">Leader:</span>
              <span className="leader-name" style={{ color: team.color }}>
                {team.leader}
              </span>
            </div>

            {team.lastGamePoints > 0 && (
              <div className="last-game" style={{ borderTop: `1px solid ${team.color}40` }}>
                <span className="last-game-label">Last Game:</span>
                <span className="last-game-score" style={{ color: team.color }}>
                  +{team.lastGamePoints}
                </span>
              </div>
            )}

            <button
              className="members-toggle"
              onClick={() => toggleExpand(team.id)}
              style={{
                color: team.color,
                borderTop: `1px solid ${team.color}40`,
              }}
            >
              <span className="toggle-text">
                {expandedTeam === team.id ? '▼' : '▶'} Members ({team.members.length})
              </span>
            </button>

            {expandedTeam === team.id && (
              <div className="members-list">
                {team.members.map((member, idx) => (
                  <div key={idx} className="member-item">
                    <span className="member-num">{idx + 1}</span>
                    <span className="member-name">{member}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="info-box">
        <h3>📝 How to Update Scores</h3>
        <pre className="code-block">{`Edit data.json → games array

Add new game:
{
  "id": "game_week2_cah",
  "week": 2,
  "type": "Cards Against Humanity",
  "date": "2026-05-08",
  "participants": [
    { "teamId": "red", "playerName": "Richard", "points": 45 },
    { "teamId": "turquoise", "playerName": "Crystal Mess", "points": 50 },
    { "teamId": "yellowgreen", "playerName": "Von", "points": 40 },
    { "teamId": "purple", "playerName": "Rockstar", "points": 48 }
  ]
}

Each team's totalPoints auto-calculates!`}</pre>
      </div>
    </div>
  );
};

export default TeamLeaderboard;