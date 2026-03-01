import { useState, useCallback } from 'react';
import { generateClient } from 'aws-amplify/data';
import { fetchUserAttributes } from 'aws-amplify/auth';
import './StopButton.css';

const client = generateClient();

function getMeetingDay() {
  // Returns 1-7 based on the current day of the week (Mon=1, Sun=7)
  // For a weeklong meeting, you'd set a meeting start date in config.
  // Here we use a simple day-of-week for demo purposes.
  const day = new Date().getDay(); // 0=Sun, 1=Mon ... 6=Sat
  return day === 0 ? 7 : day;
}

export default function StopButton({ user }) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isCooldown, setIsCooldown] = useState(false);

  const shout = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance('STOP!');
      utterance.volume = 1;
      utterance.rate = 0.7;
      utterance.pitch = 0.5;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const handlePress = useCallback(async () => {
    if (isCooldown) return;

    setIsAnimating(true);
    setIsCooldown(true);
    shout();

    try {
      const attrs = await fetchUserAttributes();
      const userName =
        [attrs.given_name, attrs.family_name].filter(Boolean).join(' ') ||
        attrs.email?.split('@')[0] ||
        'Anonymous';

      await client.models.ButtonPress.create({
        userId: user.userId,
        userName,
        userEmail: attrs.email ?? '',
        userPicture: attrs.picture ?? '',
        pressedAt: new Date().toISOString(),
        meetingDay: getMeetingDay(),
      });
    } catch (err) {
      console.error('Failed to record button press:', err);
    }

    setTimeout(() => setIsAnimating(false), 600);
    setTimeout(() => setIsCooldown(false), 3000); // 3s cooldown
  }, [isCooldown, shout, user]);

  return (
    <div className="stop-button-container">
      {isAnimating && <div className="stop-overlay">STOP!</div>}
      <button
        className={`stop-button ${isAnimating ? 'pressed' : ''} ${isCooldown ? 'cooldown' : ''}`}
        onClick={handlePress}
        disabled={isCooldown}
        aria-label="Stop button"
      >
        STOP
      </button>
      {isCooldown && !isAnimating && (
        <p className="cooldown-hint">Wait a moment before pressing again…</p>
      )}
    </div>
  );
}
