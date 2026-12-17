// -----------------------------------------------------------------------------
// CENTRAL CONTENT FILE — MARIE'S BIRTHDAY SANCTUARY
// Absolutely zero unicode emoji characters. Clean SVG and Lucide icons only.
// -----------------------------------------------------------------------------

import type { SiteContent } from '../types/content';

const baseUrl = (import.meta.env.BASE_URL || '/').endsWith('/')
  ? (import.meta.env.BASE_URL || '/')
  : `${import.meta.env.BASE_URL || '/'}/`;

export const resolveAsset = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${baseUrl}${cleanPath}`;
};

export const siteContent: SiteContent = {
  recipient: {
    name: 'Marie',
    nicknames: ['Penguin', 'Marie Gold Biscuit', 'Babu'],
    nationality: 'Proud Filipina',
    avatar: resolveAsset('images/photo1.jpg'),
    birthday: 'December 19',
    role: 'Daydreamer & Gamer',
    personality: 'Kind, Ambivert, Gentle Soul',
  },

  favorites: {
    colorName: 'Blue-Black',
    colorHex: '#0f172a',
    colorSecondaryHex: '#1e293b',
    flower: 'Tulips',
    hobby: 'Listening to music & playing games',
    pet: 'Dog',
    place: 'Home',
    artists: ['Evan Lee', 'Jungkook', 'V (Taehyung)'],
  },

  wish: {
    title: 'Her Biggest Wish',
    description:
      'That my parents have a healthy life and live so long until I succeed.',
    reflection:
      "Honestly, this says everything about you, Marie — wanting your parents healthy and happy above everything else. You're going to make them so proud.",
  },

  childhoodMemories: [
    {
      id: 'mom-charm',
      tag: 'The Charmer',
      title: 'Winning Over Every Mother',
      description:
        "Someone helped me, and his mother liked me so much! Not even surprising though — anyone's mom would like you in five minutes.",
    },
    {
      id: 'glass-throw',
      tag: 'The Little Rebel',
      title: 'The Legendary Glass Toss',
      description:
        'When I threw something at the other kid... which turned out to be a glass! Sweet on the outside, zero hesitation when someone crosses the line.',
    },
  ],

  photos: [
    {
      id: 'photo1',
      src: resolveAsset('images/photo1.jpg'),
      caption: 'Still one of my favourite pictures.',
      note: 'Little memory',
      rotation: '-rotate-2',
      date: 'Memory 01',
    },
    {
      id: 'photo2',
      src: resolveAsset('images/photo2.jpg'),
      caption: 'That smile right there.',
      note: 'Good vibes',
      rotation: 'rotate-1',
      date: 'Memory 02',
    },
    {
      id: 'photo3',
      src: resolveAsset('images/photo3.jpg'),
      caption: 'Effortlessly bright.',
      note: 'Sunny',
      rotation: '-rotate-1',
      date: 'Memory 03',
    },
    {
      id: 'photo4',
      src: resolveAsset('images/photo4.jpg'),
      caption: 'Just you being you.',
      note: 'Simply Marie',
      rotation: 'rotate-2',
      date: 'Memory 04',
    },
  ],

  playlist: [
    {
      id: 'lover',
      title: 'Lover',
      artist: 'Taylor Swift',
      src: resolveAsset('songs/lover.mp3'),
      duration: '0:49',
      cover: resolveAsset('images/photo2.jpg'),
    },
    {
      id: 'perfect',
      title: 'Perfect',
      artist: 'Ed Sheeran',
      src: resolveAsset('songs/perfect.mp3'),
      duration: '1:42',
      cover: resolveAsset('images/photo3.jpg'),
    },
  ],

  letter: {
    envelopeLabel: 'A little birthday note',
    tapToOpen: 'Open letter',
    title: 'A Letter for Marie',
    greeting: 'To Marie,',
    paragraphs: [
      'Happy Birthday, penguin (yes, Marie Gold Biscuit and babu too)!',
      "First off, I really hope your parents stay healthy, happy, and around for a very, very long time — and that you get to hit every goal you've been working toward. You genuinely deserve good things.",
      "I'm still so glad we randomly crossed paths on June 12. Who would've guessed random reels and casual chats would turn into something I actually look forward to every day? Between your voice notes, your cute accent, and all the silly little jokes we share, talking to you always makes an ordinary day feel a lot lighter.",
      'And honestly, sometimes you remind me of Hinata from Naruto — calm, gentle, and sweet without even trying.',
      'I hope this new year is super kind to you and brings plenty of good days, peace of mind, and reasons to laugh. Just keep being yourself, Marie.',
      'Happy Birthday once again!',
    ],
    signoff: 'Sending a big penguin hug,',
    sender: 'Suraj',
    text: `To Marie,

Happy Birthday, penguin (yes, Marie Gold Biscuit and babu too)!

First off, I really hope your parents stay healthy, happy, and around for a very, very long time — and that you get to hit every goal you've been working toward. You genuinely deserve good things.

I'm still so glad we randomly crossed paths on June 12. Who would've guessed random reels and casual chats would turn into something I actually look forward to every day? Between your voice notes, your cute accent, and all the silly little jokes we share, talking to you always makes an ordinary day feel a lot lighter.

And honestly, sometimes you remind me of Hinata from Naruto — calm, gentle, and sweet without even trying.

I hope this new year is super kind to you and brings plenty of good days, peace of mind, and reasons to laugh. Just keep being yourself, Marie.

Happy Birthday once again!

Sending a big penguin hug,
Suraj`,
    continueLabel: 'Continue the Journey',
  },

  // Legacy compat fields
  entrance: {
    heading: 'A Little World Made Just for You',
    supporting: "There's something special waiting inside.",
    ctaLabel: 'Enter Your Birthday World',
    welcomeMessage: 'Welcome, {name}.',
    welcomeSubtext: 'Your midnight is almost here.',
  },

  birthdayGift: {
    greeting: 'Happy Birthday, {name}!',
    subtext: "I made this little universe just for you. Ready to see what's inside?",
    boxPrompt: 'Tap to open',
    continueLabel: 'Unlock the First Mystery',
  },

  chapters: {
    chapter1: {
      type: 'quiz',
      title: 'Chapter 1: Her Favourite Colour',
      question: 'Which colour feels most like Marie?',
      options: [
        { id: 'pink', label: 'Pink' },
        { id: 'blue-black', label: 'Blue-black' },
        { id: 'purple', label: 'Purple' },
      ],
      correctOptionId: 'blue-black',
      hint: 'Think of the midnight sky.',
      successMessage: 'Deep, calming, and beautiful — just like you.',
    },
    chapter2: {
      type: 'quiz',
      title: 'Chapter 2: Her Favourite Songs',
      question: "Which songs are among Marie's favourites?",
      options: [
        { id: 'lover', label: 'Lover' },
        { id: 'perfect', label: 'Perfect' },
        { id: 'both', label: 'Both Lover and Perfect' },
      ],
      correctOptionId: 'both',
      hint: 'Two beautiful songs for a beautiful soul.',
      successMessage: 'Two timeless melodies for an unforgettable birthday.',
    },
    chapter3: {
      type: 'choice',
      title: 'Chapter 3: Choose Her Sky',
      question: 'If you could give Marie the perfect night sky, which would it be?',
      options: [
        { id: 'rainy', label: 'Rainy Night', atmosphericEffect: 'rain' },
        { id: 'snowy', label: 'Snowy Night', atmosphericEffect: 'snow' },
      ],
      successMessage: 'A soothing choice. Let the atmosphere surround you.',
    },
    chapter4: {
      type: 'riddle',
      title: 'Chapter 4: A Little Message for Marie',
      question: 'I bloom in beautiful colours with an elegant cup-like shape. What am I?',
      options: [
        { id: 'tulip', label: 'Tulip' },
        { id: 'sunflower', label: 'Sunflower' },
        { id: 'rose', label: 'Rose' },
        { id: 'lily', label: 'Lily' },
      ],
      correctOptionId: 'tulip',
      hint: 'Known for its elegant, cup-like shape.',
      finalMessage: 'You found the secrets hidden in this world.',
      continueLabel: 'Discover Your Little World',
    },
  },

  audio: {
    mainTrack: {
      id: 'lover',
      title: 'Lover',
      src: '/songs/lover.mp3',
    },
    finalTrack: {
      id: 'perfect',
      title: 'Perfect',
      src: '/songs/perfect.mp3',
    },
    startMuted: false,
  },

  a11y: {
    enterButtonLabel: 'Enter the birthday experience',
    musicPlayLabel: 'Play music',
    musicPauseLabel: 'Pause music',
    musicMuteLabel: 'Mute music',
    musicUnmuteLabel: 'Unmute music',
    starFieldLabel: 'Decorative star field',
  },
};

export const content = siteContent;

export function interpolateName(template: string): string {
  return template.replace(/\{name\}/g, siteContent.recipient.name);
}

export function getRecipientName(): string {
  return siteContent.recipient.name;
}

export default siteContent;