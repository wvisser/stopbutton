import { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';
import './Leaderboard.css';

const client = generateClient();

const DAY_LABELS = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function Leaderboard() {
  const [presses, setPresses] = useState([]);
  const [selectedDay, setSelectedDay] = useState(0); // 0 = all days
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const sub = client.models.ButtonPress.observeQuery().subscribe({
      next: ({ items }) => {
        const sorted = [...items].sort(
          (a, b) => new Date(b.pressedAt) - new Date(a.pressedAt)
        );
        setPresses(sorted);
        setLoading(false);
      },
      error: (err) => {
        console.error('Error subscribing to button presses:', err);
        setLoading(false);
      },
    });

    return () => sub.unsubscribe();
  }, []);

  const filtered =
    selectedDay === 0
      ? presses
      : presses.filter((p) => p.meetingDay === selectedDay);

  // Tally per user
  const tally = filtered.reduce((acc, p) => {
    acc[p.userName] = (acc[p.userName] || 0) + 1;
    return acc;
  }, {});
  const ranked = Object.entries(tally)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const days = [...new Set(presses.map((p) => p.meetingDay))].sort();

  return (
    <div className="leaderboard">
      <h2>Button Presses</h2>

      <div className="day-filter">
        <button
          className={selectedDay === 0 ? 'active' : ''}
          onClick={() => setSelectedDay(0)}
        >
          All Days
        </button>
        {days.map((d) => (
          <button
            key={d}
            className={selectedDay === d ? 'active' : ''}
            onClick={() => setSelectedDay(d)}
          >
            {DAY_LABELS[d] ?? `Day ${d}`}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="loading">Loading…</p>
      ) : (
        <>
          <div className="tally-section">
            <h3>Top Stoppers</h3>
            {ranked.length === 0 ? (
              <p className="empty">No presses yet. Be the first!</p>
            ) : (
              <ol className="tally-list">
                {ranked.map(([name, count], i) => (
                  <li key={name} className={i === 0 ? 'first-place' : ''}>
                    <span className="rank">#{i + 1}</span>
                    <span className="name">{name}</span>
                    <span className="count">{count}x</span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="history-section">
            <h3>Recent Activity</h3>
            {filtered.length === 0 ? (
              <p className="empty">No activity yet.</p>
            ) : (
              <ul className="history-list">
                {filtered.slice(0, 20).map((p) => (
                  <li key={p.id}>
                    <span className="history-name">{p.userName}</span>
                    <span className="history-time">
                      {DAY_LABELS[p.meetingDay]} {formatTime(p.pressedAt)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
