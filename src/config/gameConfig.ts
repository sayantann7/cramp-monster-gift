// ============================================================
// Customize everything about "Operation: Defeat the Cramp Monster" here!
// Colors, copy, letter message, monster dialogue, and attack stats
// are all organized in this single configuration file.
// ============================================================

export type ScreenId =
  | 'welcome'
  | 'intro'
  | 'battle'
  | 'victory'
  | 'letter'
  | 'gift';

export type AttackId =
  | 'flower-bomb'
  | 'chocolate-missile'
  | 'love-explosion'
  | 'mega-hug'
  | 'happiness-spell';

export interface AttackDefinition {
  id: AttackId;
  label: string;
  emoji: string;
  damage: number;
  tagline: string;
  buttonGradient: string;
  accentColor: string;
  borderColor: string;
  reactions: string[];
}

export const THEME_COLORS = {
  pastelPink: '#FFD6E5',
  softLavender: '#E8DDFD',
  cream: '#FFF9F0',
  babyBlue: '#DDF2FF',
  rosePink: '#F6A6C1',
  darkPlum: '#56364E',
} as const;

export const GAME_COPY = {
  welcome: {
    badge: 'Operation: Defeat the Cramp Monster',
    heading: 'Hey, Bhumii! 🌷',
    subheading: "I heard someone's having a really difficult day...",
    body: 'Well, your Uglu Buglu has a little mission for you.',
    cta: "LET'S SAVE THE DAY ♡",
  },
  intro: {
    eyebrow: 'ALERT IN THE FLOWER KINGDOM',
    monsterName: 'THE CRAMP MONSTER',
    dialogue: 'MWAHAHAHA! I HAVE ARRIVED TO RUIN YOUR DAY!',
    description:
      "This little troublemaker has invaded Bhumika's Flower Kingdom. We cannot let this continue.",
    cta: 'PREPARE FOR BATTLE!',
  },
  battle: {
    monsterLabel: 'CRAMP MONSTER',
    maxHp: 100,
    worriedThreshold: 50,
    terrifiedThreshold: 20,
    idleLines: [
      'Try your worst! I am immune to kindness!',
      'Hmph! Nobody even likes flowers anyway!',
      'Hey Bhumii, I brought drama AND a tiny grumpy cloud!',
      'You dare challenge the Mighty Cramp Monster?',
    ],
    worriedLines: [
      'Wait... why is it actually working?!',
      'Okay, rude! Who gave you snacks AND sparkles?',
      'Hold on, I need a quick timeout to rethink my life.',
      'Stop being so cozy! It ruins my evil aesthetic!',
    ],
    terrifiedLines: [
      'WAIT STOP! I APOLOGIZE! I AM SORRY!',
      'OKAY BHUMII, TELL UGLU BUGLU TO CALL OFF THE FLOWERS!',
      'NOT ANOTHER ATTACK! I JUST WANTED ATTENTION!',
      'PLEASE, I AM MELTING INTO GLITTER!',
    ],
    defeatedLine: 'NOOOO! TOO... MUCH... WHOLESOMENESS...!!',
  },
  victory: {
    heading: 'YOU DID IT!!! 🎉',
    subheading: 'THE FLOWER KINGDOM HAS BEEN SAVED!',
    body: "Congratulations Bhumii, you're officially the strongest person in this kingdom.",
    cta: 'CLAIM YOUR REWARD 🎁',
  },
  gift: {
    prompt: 'One last thing...',
    tapHint: 'Tap the gift box to open it!',
    message:
      "If I could, I'd give you a million flowers today. Until then, here's your little virtual garden. 🌷",
    subMessage:
      'Sending you all the softness, snacks, and good vibes. — Your Uglu Buglu',
    cta: 'PLAY AGAIN ♡',
  },
} as const;

export const ATTACKS: AttackDefinition[] = [
  {
    id: 'flower-bomb',
    label: 'FLOWER BOMB',
    emoji: '🌸',
    damage: 15,
    tagline: '15 dmg',
    buttonGradient: 'from-[#FFE5EF] to-[#FFD1E3]',
    accentColor: '#E86C9B',
    borderColor: '#F6A6C1',
    reactions: [
      'HEY! THAT FLOWER WAS UNNECESSARY!',
      'ACHOO! STOP THROWING PRETTY PETALS AT ME!',
      'MY DARK AURA IS GETTING POLLINATED!',
    ],
  },
  {
    id: 'chocolate-missile',
    label: 'CHOCOLATE MISSILE',
    emoji: '🍫',
    damage: 20,
    tagline: '20 dmg',
    buttonGradient: 'from-[#F7E6DA] to-[#EDD0BE]',
    accentColor: '#8B5A42',
    borderColor: '#D4A589',
    reactions: [
      'NOT THE CHOCOLATE! MY ONLY WEAKNESS!',
      'OH NO, IT IS 70% COCOA AND 100% FATAL!',
      'WHO WEAPONIZED SNACKS?! I DEMAND A REFUND!',
    ],
  },
  {
    id: 'love-explosion',
    label: 'LOVE EXPLOSION',
    emoji: '💗',
    damage: 25,
    tagline: '25 dmg',
    buttonGradient: 'from-[#FFD6E5] to-[#FBBCD3]',
    accentColor: '#D94B84',
    borderColor: '#F088B0',
    reactions: [
      'WHO AUTHORIZED THAT MUCH AFFECTION?!',
      'I DEMAND A REFUND!',
      'ERROR 404: GRUMPINESS NOT FOUND!',
    ],
  },
  {
    id: 'mega-hug',
    label: 'MEGA HUG',
    emoji: '🧸',
    damage: 20,
    tagline: '20 dmg',
    buttonGradient: 'from-[#FFF1DB] to-[#FFE0B5]',
    accentColor: '#C47D3B',
    borderColor: '#E8B87D',
    reactions: [
      'UNHAND ME! IT IS TOO WARM AND COMFY!',
      'HELP! I AM BEING SQUEEZED INTO NICENESS!',
      'THIS VIOLATES ALL MONSTER REGULATIONS!',
    ],
  },
  {
    id: 'happiness-spell',
    label: 'HAPPINESS SPELL',
    emoji: '✨',
    damage: 30,
    tagline: '30 dmg',
    buttonGradient: 'from-[#E8DDFD] to-[#DDF2FF]',
    accentColor: '#7A5CC7',
    borderColor: '#C2AEEF',
    reactions: [
      'MY EYES! IT IS TOO SPARKLY!',
      'DID YOU JUST CAST GOOD VIBES ON ME?!',
      'OWW! MY DRAMATIC MONOLOGUE IS RUINED!',
    ],
  },
];

// ============================================================
// EDITABLE LETTER CONTENT
// Feel free to customize the title, paragraphs, and sign-off!
// ============================================================
export const LETTER_CONTENT = {
  envelopeLabel: 'For Bhumii 💌',
  envelopeHint: 'Tap to open your little letter',
  dateStamp: 'From your Uglu Buglu',
  title: 'A Little Note For You',
  paragraphs: [
    'Hey, Bhumii. ❤️',
    "I know today isn't exactly the best day, and I wish I could be there to make things a little easier.",
    'So I made you this tiny little world. It might not fix anything, but hopefully it gives you a reason to smile for a little while.',
    "Remember that you don't have to be cheerful all the time. You can be grumpy, dramatic, sleepy or completely unproductive.",
    'You deserve to be pampered, spoiled and surrounded by flowers.',
    'And for the record, I think you did a pretty great job defeating that stupid monster.',
    'Take care of yourself, okay?',
    'Sending you the biggest virtual hug. ❤️',
    '— Your Uglu Buglu',
  ],
  continueCta: 'ONE LAST SURPRISE 🎁',
  skipCta: 'Show all text',
};
