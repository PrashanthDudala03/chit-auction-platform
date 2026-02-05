import React, { useState, useEffect } from 'react'
import gamificationService from '../services/gamificationService'
import './Leaderboard.css'

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLeaderboard()
  }, [])

  const loadLeaderboard = async () => {
    try {
      setLoading(true)
      const data = await gamificationService.getLeaderboard()
      setLeaderboard(data)
    } catch (error) {
      console.error('Failed to load leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRankEmoji = (rank) => {
    if (rank === 1) return '??'
    if (rank === 2) return '??'
    if (rank === 3) return '??'
    return #\
  }

  const getLevelBadge = (level) => {
    if (level >= 10) return '???'
    if (level >= 5) return '??'
    if (level >= 2) return '?'
    return '??'
  }

  if (loading) {
    return <div className="leaderboard-loading">Loading leaderboard...</div>
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h1>?? Leaderboard</h1>
        <p>Top performing members based on points and activity</p>
      </div>

      {leaderboard.length === 0 ? (
        <div className="leaderboard-empty">
          <p>No rankings yet. Be the first to join and earn points!</p>
        </div>
      ) : (
        <>
          <div className="top-three">
            {leaderboard.slice(0, 3).map((member, index) => (
              <div key={member.user_id} className={\podium-item rank-\\}>
                <div className="podium-rank">{getRankEmoji(index + 1)}</div>
                <div className="podium-avatar">
                  <div className="avatar-circle">
                    {member.user_id}
                  </div>
                </div>
                <div className="podium-name">User #{member.user_id}</div>
                <div className="podium-points">{member.total_points.toLocaleString()} pts</div>
                <div className="podium-level">
                  {getLevelBadge(member.level)} Level {member.level}
                </div>
              </div>
            ))}
          </div>

          <div className="leaderboard-list">
            <table>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>User</th>
                  <th>Level</th>
                  <th>Points</th>
                  <th>Badges</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.slice(3).map((member) => (
                  <tr key={member.user_id}>
                    <td className="rank-cell">#{member.rank}</td>
                    <td className="user-cell">
                      <div className="user-avatar">U{member.user_id}</div>
                      <span>User #{member.user_id}</span>
                    </td>
                    <td className="level-cell">
                      {getLevelBadge(member.level)} {member.level}
                    </td>
                    <td className="points-cell">
                      <strong>{member.total_points.toLocaleString()}</strong>
                    </td>
                    <td className="badges-cell">
                      {member.badges && Array.isArray(member.badges) ? member.badges.length : 0} ??
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

export default Leaderboard