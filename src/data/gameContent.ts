export interface ScreenshotItem {
  id: string;
  levelLabel: string;
  tabLabel: string;
  title: string;
  caption: string;
  goals: string;
  imagePath: string;
  alt: string;
}

export const GAME_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'lv23-blast',
    levelLabel: 'Level 23',
    tabLabel: 'LV 23 Blast',
    title: 'Double Rainbow Beam Combo',
    caption: 'Trigger vertical and horizontal rainbow beams across shaped puzzle boards to hatch hidden chicks.',
    goals: 'Hatch 5 chicks · Clear 20 jelly tiles · Smash chocolate blocks',
    imagePath: './assets/aistudio/IMG_5305_4fcaf212.jpeg',
    alt: 'Level 23 gameplay showing rainbow cross beams clearing tiles and hatching pink chicks',
  },
  {
    id: 'lv27-lightning',
    levelLabel: 'Level 27',
    tabLabel: 'LV 27 Lightning',
    title: 'Sprinkle Orb Lightning Chain',
    caption: 'Match five in a row to create a Sprinkle Orb that zaps every matching candy tile on the board at once.',
    goals: 'Clear golden waffle grids · Collect purple star gems · Pop berry jellies',
    imagePath: './assets/aistudio/IMG_5297_52645a4b.jpeg',
    alt: 'Level 27 gameplay showing a rainbow sprinkle orb firing lightning bolts across red jelly tiles',
  },
  {
    id: 'lv32-waffles',
    levelLabel: 'Level 32',
    tabLabel: 'LV 32 Ice & Waffles',
    title: 'Frosty Ice & Golden Waffles',
    caption: 'Break through frosty ice panes and toasted waffle squares while guiding little chicks safely down the board.',
    goals: 'Rescue 4 chicks · Melt 12 ice panes · Clear 5 waffles',
    imagePath: './assets/aistudio/IMG_5304_0645edfa.jpeg',
    alt: 'Level 32 gameplay showing ice tiles, waffle blocks, and three pink chicks in eggs',
  },
  {
    id: 'lv31-cages',
    levelLabel: 'Level 31',
    tabLabel: 'LV 31 Locks',
    title: 'Bubble Pearls & Cross Locks',
    caption: 'Unlock crisscrossed puzzle cages and pop glowing pink bubble rings with clever color cascades.',
    goals: 'Unlock 10 cages · Pop 7 bubble rings · Collect 28 green tiles',
    imagePath: './assets/aistudio/IMG_5301_420618b8.jpeg',
    alt: 'Level 31 gameplay showing locked cage tiles and glowing bubble rings',
  },
  {
    id: 'lv29-swirls',
    levelLabel: 'Level 29',
    tabLabel: 'LV 29 Chicks',
    title: 'Chocolate Frames & Swirl Stones',
    caption: 'Clear rich chocolate frames and swirling stones to open paths for every baby chick in the nest.',
    goals: 'Hatch 5 chicks · Break 12 chocolate frames · Clear 6 swirl stones',
    imagePath: './assets/aistudio/IMG_5300_64fbad9c.jpeg',
    alt: 'Level 29 gameplay showing chocolate-framed tiles, swirl stones, and three chicks',
  },
];

export interface MechanicItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const GAME_MECHANICS: MechanicItem[] = [
  {
    number: '01.',
    title: 'Hatch & Rescue Little Chicks',
    description: 'Make matches next to speckled eggs to help friendly pink chicks pop out and join your nest.',
    detail: 'Visual, non-violent goals designed for ages 4–10',
  },
  {
    number: '02.',
    title: 'Rainbow Lightning & Laser Blasts',
    description: 'Line up four or five candies to earn striped beams and Sprinkle Orbs that light up the whole board.',
    detail: 'Rewards pattern recognition and planning ahead',
  },
  {
    number: '03.',
    title: 'Playful Puzzles: Waffles, Ice & Locks',
    description: 'Each stage introduces gentle new obstacles—from frosty ice squares to crispy waffle tiles and chocolate frames.',
    detail: 'Over 40 hand-tuned boards with steady pacing',
  },
  {
    number: '04.',
    title: 'Helper Pals & Gentle Hint Mode',
    description: 'Stuck on a tricky turn? Kids can tap the Hint button anytime for a friendly sparkle nudge without timers or pressure.',
    detail: 'No countdown clocks, no energy paywalls, no ads',
  },
];

export interface CoppaDataRow {
  category: string;
  collected: string;
  purpose: string;
  retention: string;
}

export const COPPA_DATA_MATRIX: CoppaDataRow[] = [
  {
    category: 'Child Name, Email, or Phone',
    collected: 'Never Collected',
    purpose: 'Not applicable — no accounts or profiles exist',
    retention: '0 days (none stored)',
  },
  {
    category: 'Precise Location / GPS',
    collected: 'Never Collected',
    purpose: 'Not applicable — offline-capable game',
    retention: '0 days (none stored)',
  },
  {
    category: 'Photos, Voice, or Camera',
    collected: 'Never Collected',
    purpose: 'Camera & microphone permissions are never requested',
    retention: '0 days (none stored)',
  },
  {
    category: 'Advertising IDs / Trackers',
    collected: 'Never Collected',
    purpose: '100% ad-free; zero third-party ad SDKs',
    retention: '0 days (none stored)',
  },
  {
    category: 'Level Progress & Audio Toggle',
    collected: 'On-Device Only',
    purpose: 'Remembers unlocked stages and sound settings locally',
    retention: 'Stored on device until cleared or uninstalled',
  },
  {
    category: 'Parent Support Email (Optional)',
    collected: 'Parent-Initiated Only',
    purpose: 'One-time reply to a parent question after Parent Gate check',
    retention: 'Deleted within 30 days of resolving request',
  },
];

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    number: '01.',
    title: 'Overview & COPPA Commitment',
    paragraphs: [
      'SunnySprout Games ("we," "our," or "us") builds Pop & Hatch specifically for children and families. Protecting children’s privacy online is foundational to how we design every screen, puzzle, and support channel.',
      'This Privacy Policy complies with the United States Children’s Online Privacy Protection Act (COPPA, 16 C.F.R. Part 312), as well as applicable family privacy standards including GDPR-K and the Apple Kids Category & Google Play Families guidelines. Pop & Hatch is designed so children can play freely without creating an account, sharing personal details, or viewing third-party advertisements.',
    ],
  },
  {
    id: 'no-collection',
    number: '02.',
    title: 'Information We Do Not Collect from Children',
    paragraphs: [
      'We do not knowingly collect, solicit, store, or share personal information from children under 13 years of age (or the applicable age of digital consent in your jurisdiction). Specifically, Pop & Hatch never collects:',
    ],
    bullets: [
      'First or last names, home addresses, usernames, or child email addresses',
      'Telephone numbers, school names, or persistent social identifiers',
      'Precise geolocation data, GPS coordinates, or Wi-Fi/Bluetooth beacons',
      'Photos, videos, voice recordings, or access to device contacts and calendars',
      'Persistent advertising identifiers (IDFA, AAID), cross-app tracking cookies, or behavioral profiles',
    ],
  },
  {
    id: 'local-storage',
    number: '03.',
    title: 'Local On-Device Gameplay Storage',
    paragraphs: [
      'To make Pop & Hatch enjoyable across play sessions, basic gameplay state—such as completed levels, high scores, rescued chick totals, and sound or hint preferences—is saved strictly locally on your device using standard local storage.',
      'This local save data never leaves your phone, tablet, or browser, is not linked to any personal identity, and is never transmitted to analytics brokers or remote profiling servers. Parents or children can reset or clear local progress at any time through device settings or by clearing site/app data.',
    ],
  },
  {
    id: 'parent-gate',
    number: '04.',
    title: 'Parent Gate & Parent-Initiated Inquiries',
    paragraphs: [
      'Any external link, support form, or privacy inquiry inside Pop & Hatch is placed behind an adult Parent Gate (such as a two-step multiplication or addition verification check) designed to prevent children from submitting information without a parent or legal guardian present.',
      'When a parent or guardian passes the Parent Gate and voluntarily sends us a question at privacy@sunnysproutgames.com or through our Parent Inquiry Form, we collect only the parent’s email address and message for the sole purpose of answering that specific request (in accordance with COPPA’s one-time response exception, 16 C.F.R. § 312.5(c)(3)). We do not add parent emails to marketing lists, and we delete support correspondence once the inquiry is resolved.',
    ],
  },
  {
    id: 'zero-ads',
    number: '05.',
    title: 'Zero Advertising, Analytics SDKs, or Social Plugins',
    paragraphs: [
      'Pop & Hatch contains zero third-party advertising networks, zero programmatic ad banners, zero rewarded-video ad trackers, and zero social media sharing buttons.',
      'Because we do not integrate behavioral analytics or ad-tech SDKs, no third party collects device fingerprints, IP-based profiles, or usage telemetry from children playing the game.',
    ],
  },
  {
    id: 'parental-rights',
    number: '06.',
    title: 'Parental Rights Under COPPA',
    paragraphs: [
      'As a parent or legal guardian, you retain complete control over any information associated with your family. Under COPPA, you have the right at any time to:',
    ],
    bullets: [
      'Review any personal information that may have been inadvertently submitted to us',
      'Request immediate deletion of any correspondence or data held by SunnySprout Games',
      'Refuse any further collection or use of information and revoke prior consent',
      'Ask questions about our technical safeguards, local storage, or third-party service exclusions',
    ],
  },
  {
    id: 'security-updates',
    number: '07.',
    title: 'Data Security & Policy Updates',
    paragraphs: [
      'Any parent-submitted support communication is transmitted over encrypted HTTPS/TLS channels and restricted strictly to authorized privacy support personnel. If we ever inadvertently discover that personal information from a child under 13 was submitted without verifiable parental consent, we will delete it immediately.',
      'If we update this Privacy Policy in a way that changes how family or child data is handled, we will update the Effective Date below and, where required by COPPA, obtain verifiable parental consent before applying any new practices.',
    ],
  },
];
