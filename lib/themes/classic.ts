import { Theme } from './types';

export const classic: Theme = {
  id: 'classic',
  hero: { kind: 'image', src: '/quiz-icon.png' },
  optionIcons: ['▲', '◆', '●', '■'],
  effects: { snow: false, fairyLights: false },
  confetti: { colors: ['#22d3ee', '#a855f7', '#ec4899', '#f59e0b', '#22c55e'] },
  sound: { synth: 'classic' },
  copy: {
    joinHeading: 'Join the quiz',
    joinCta: "Let's go!",
    scanToJoin: 'Scan to join!',
    playerBadge: '',

    waitingEmoji: '⏳',
    youreIn: (name) => `You're in, ${name}!`,
    waitingForHost: 'Eyes on the big screen, we start soon.',
    lockedIn: 'Locked in ✓ Waiting for the others...',

    timeUp: "Time's up! ⏰",
    allIn: "Everyone's in! 🙌",

    revealMark: '✅',
    funFactLabel: 'Did you know?',
    correctEmoji: '🎉',
    correctTitle: 'Correct!',
    wrongEmoji: '😬',
    wrongTitle: 'Not quite!',
    tooSlowEmoji: '⏰',
    tooSlowTitle: 'Too slow!',
    streak: (n) => `🔥 ${n} in a row!`,

    halfwayEmoji: '🏆',
    halfwayTitle: 'Halfway Leaderboard',
    playerHalfwayTitle: 'Halfway there!',
    finalEmoji: '🎯',
    finalTitle: "That's a wrap!",
    finalSubtitle: 'Get ready for the podium reveal...',
    playerFinalSubtitle: 'Eyes on the big screen for the podium reveal!',

    honorableTitle: 'Amazing effort, everyone!',
    honorableSubtitle: 'A big shoutout to our top players:',
    podiumNext: 'Now for the podium...',
    winnerEmoji: '👑',
    winnerLabel: 'Winner!',
    congrats: 'Congratulations! 🎉',
    podiumTitle: 'Final Podium',
    thanks: 'Thanks for playing! 💙',
  },
};
