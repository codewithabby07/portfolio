export type TemplateEditableField = {
  key: string;
  label: string;
  placeholder: string;
  type?: "text" | "textarea" | "select";
  required?: boolean;
  hint?: string;
  defaultValue?: string;
};

export type WebsiteTemplate = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  currency: string;
  tagline: string;
  description: string;
  features: string[];
  previewImage: string;
  badge?: string;
  demoUrl: string;
  demoNotice: string;
  ordersCount: number;
  rating: number;
  reviewsCount: number;
  maxPhotos: number;
  editableFields: TemplateEditableField[];
  customizationFields: {
    senderName: boolean;
    receiverName: boolean;
    photoChange: boolean;
    customMessage: boolean;
  };
};

export const templates: WebsiteTemplate[] = [
  {
    id: "birthday-scrapbook",
    slug: "birthday-scrapbook",
    name: "3D Birthday Scrapbook & Album",
    category: "Birthday & Celebrations",
    price: 299,
    originalPrice: 699,
    currency: "₹",
    ordersCount: 1680,
    rating: 4.9,
    reviewsCount: 318,
    maxPhotos: 14,
    tagline: "Cinematic curtain reveal, floating memory cards, interactive 3D sketchbook album, and iMessage finale.",
    description:
      "An unforgettable multi-section birthday experience. Starts with a glowing age reveal behind velvet curtains with celebration music, flows into floating interactive memory cards with your custom captions, features a real 3D page-flipping sketchbook album loaded with your photos, and finishes with an animated iMessage chat finale.",
    features: [
      "Cinematic Curtain Reveal with Live Age Counter & Music Player",
      "10 Floating Interactive Memory Cards with Custom Captions",
      "Interactive 3D Page-Flipping Sketchbook Photo Album",
      "Supports 14+ Personal Photos Across Gallery, Heart Collage & Album",
      "Animated iPhone iMessage Finale with Your Custom Chat Lines",
      "Custom Birthday Person Name, Age & Sender Personalization",
      "Instant Shareable Private Link for WhatsApp & Instagram",
    ],
    previewImage: "/images/templates/birthday-scrapbook.png",
    badge: "New • 3D Album",
    demoUrl: "https://happy-birthday-template-alpha.vercel.app",
    demoNotice: "Preview Mode — Test the curtain reveal, floating cards, and 3D sketchbook album. When you order, all 14+ photos, names, card captions, and finale messages are personalized.",
    editableFields: [
      { key: "receiverName", label: "Birthday Person's Name", placeholder: "e.g. Sweety or Priya", defaultValue: "Sweety", required: true },
      { key: "senderName", label: "Your Name (Sender)", placeholder: "e.g. Abby", defaultValue: "Abby", required: true },
      { key: "age", label: "Age Turning", placeholder: "e.g. 22", defaultValue: "22" },
      { key: "finaleMessage", label: "iMessage Finale Chat Lines (One bubble per line)", placeholder: "Write your finale chat lines (each new line = 1 message bubble)...", defaultValue: "Happppyeee birthday Sweety ❤️\nik last bday pr ek problem hogyi thi isliye ye wala bilkul special banana chahta hu,\ni hope ye dekh ke apke chotu se face pe ek badi si smile to aai hogi,\nAfterall m hito hu jiski responsibility h wo smile maintain krna 😭\nHappppyeee birthday Sweety 🫂", type: "textarea" },
      { key: "card1Caption", label: "Memory Card 1 Caption", placeholder: "Cutie 🥹", defaultValue: "Cutie 🥹" },
      { key: "card2Caption", label: "Memory Card 2 Caption", placeholder: "Baddie 😎", defaultValue: "Baddie 😎" },
      { key: "card3Caption", label: "Memory Card 3 Caption", placeholder: "Pretty ✨", defaultValue: "Pretty ✨" },
      { key: "card4Caption", label: "Memory Card 4 Caption", placeholder: "My Love 🤍", defaultValue: "My Love 🤍" },
      { key: "card5Caption", label: "Memory Card 5 Caption", placeholder: "Sunshine ☀️", defaultValue: "Sunshine ☀️" },
      { key: "card6Caption", label: "Memory Card 6 Caption", placeholder: "Angel 🪽", defaultValue: "Angel 🪽" },
      { key: "card7Caption", label: "Memory Card 7 Caption", placeholder: "Beautiful 🌸", defaultValue: "Beautiful 🌸" },
      { key: "card8Caption", label: "Memory Card 8 Caption", placeholder: "Dream Girl 💫", defaultValue: "Dream Girl 💫" },
      { key: "card9Caption", label: "Memory Card 9 Caption", placeholder: "Queen 👑", defaultValue: "Queen 👑" },
      { key: "card10Caption", label: "Memory Card 10 Caption", placeholder: "Always You 🫶", defaultValue: "Always You 🫶" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "birthday-wish",
    slug: "birthday-wish",
    name: "Interactive Birthday Wish Website",
    category: "Birthday & Celebrations",
    price: 149,
    originalPrice: 499,
    currency: "₹",
    ordersCount: 1840,
    rating: 4.9,
    reviewsCount: 342,
    maxPhotos: 1,
    tagline: "iOS lockscreen notification intro, Spotify-style 'Year Wrapped' stats, interactive candle blow-out, and personal letter.",
    description:
      "A cinematic birthday experience designed to celebrate someone special. Features a realistic phone lockscreen notification intro, a personalized 'Year in Review Wrapped' stats card series, an interactive birthday cake where they hold to wish and tap flames to blow out the candles, and an unopened gift box with your customized memories and photos.",
    features: [
      "Realistic iOS Lockscreen Notification Buzz Intro",
      "Spotify-Style 'Your Year, Wrapped' Personalized Stats Cards",
      "Interactive 3D Cake with Hold-to-Wish & Tap-to-Blow Candles",
      "Surprise Unopened Gift Box with Private Letter & Photos",
      "Atmospheric Celebration Music & Sound Effects Included",
      "Custom Sender & Birthday Star Name Personalization",
      "Instant Shareable Private Link for WhatsApp & Instagram",
    ],
    previewImage: "/images/templates/birthday-wish.png",
    badge: "1.8k+ ordered",
    demoUrl: "https://blissful-fermi-sigma.vercel.app/p/hrr1hy7f",
    demoNotice: "Preview Mode — Test the live interactive cake, wrapped stats, and animations. When you order, all names, stats, photos, and letters are personalized for your birthday star.",
    editableFields: [
      { key: "birthdayPersonName", label: "Birthday Person Name (Star)", placeholder: "e.g. Kiara", defaultValue: "Kiara", required: true },
      { key: "senderName", label: "Your Name (Sender)", placeholder: "e.g. Abby", defaultValue: "Abby", required: true },
      { key: "age", label: "Age Turning", placeholder: "e.g. 21", defaultValue: "21" },
      { key: "birthdayDate", label: "Birthday Date", placeholder: "e.g. 14 November", defaultValue: "14 November" },
      { key: "mainCharacterDays", label: "Wrapped Stat: 'Days you were the main character'", placeholder: "Default: 365", defaultValue: "365 (no breaks. no notes.)" },
      { key: "topMood", label: "Wrapped Stat: 'Your top mood this year'", placeholder: "Default: Iconic", defaultValue: "Iconic (runner-up: hungry)" },
      { key: "birthdayLetter", label: "Heartfelt Unopened Letter & Memories", placeholder: "Write a personal message for the surprise gift box...", defaultValue: "Happy Birthday to my favourite person in the world! You make every single day brighter, funnier, and softer. Keep shining!", type: "textarea" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "the-sorry-bear",
    slug: "the-sorry-bear",
    name: "The Sorry Bear",
    category: "Love & Relationships",
    price: 99,
    originalPrice: 429,
    currency: "₹",
    ordersCount: 1420,
    rating: 4.9,
    reviewsCount: 289,
    maxPhotos: 1,
    tagline: "Interactive teddy bear apology microsite with playful animations.",
    description:
      "When a simple message isn't enough, send an interactive card that brings a smile. Features an animated bear, playful interactive prompts that playfully dodge rejection, customizable letter, soft background audio, and a warm reconciliation finale.",
    features: [
      "Cute Animated Sad Bear with Playful Interactive Reactions",
      "Interactive 'Please Forgive Me' Buttons & Whimsical Effects",
      "Heartfelt Apology Letter with Custom Sender & Receiver Names",
      "Soft Acoustic & Lo-Fi Background Audio Included",
      "Optional Couple Memories & Photo Frame Integration",
      "Instant Private Link Delivered Direct to Your WhatsApp",
      "Guaranteed to Bring a Smile on Mobile & Desktop",
    ],
    previewImage: "/images/templates/the-sorry-bear.png",
    badge: "1.4k+ ordered",
    demoUrl: "https://the-sorry-bear-apology-website-temp.vercel.app",
    demoNotice: "Preview Mode — Watch the cute bear animations and playful interactions. Customized with your names and personal apologies upon order.",
    editableFields: [
      { key: "receiverName", label: "Their Name (Angry Cutie)", placeholder: "e.g. Kiara", defaultValue: "Kiara", required: true },
      { key: "senderName", label: "Your Name (Sender)", placeholder: "e.g. Buddhu Bhaalu", defaultValue: "Buddhu Bhaalu", required: true },
      { key: "apologyMessage", label: "Custom Apology Message", placeholder: "e.g. I am really sorry...", defaultValue: "I am really sorry for hurting you. You mean the entire world to me, and my day is empty without your smile. Please forgive your silly bear!", type: "textarea" },
      { key: "reconciliationNote", label: "Final Warm Reconciliation Note", placeholder: "e.g. Can I take you out for ice cream?", defaultValue: "Can I take you out for your favourite ice cream tonight?" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "birthday-premiere",
    slug: "birthday-premiere",
    name: "Birthday Premiere",
    category: "Birthday & Celebrations",
    price: 99,
    originalPrice: 429,
    currency: "₹",
    ordersCount: 960,
    rating: 4.8,
    reviewsCount: 195,
    maxPhotos: 1,
    tagline: "The viral cinema premiere ticket & movie countdown celebration experience.",
    description:
      "A blockbuster celebration format that turns their birthday into a grand movie premiere. Features an authentic customizable cinema ticket, movie-style opening credits countdown, personalized highlight reels and photo frames, celebration soundtracks, and a heartfelt director's cut personal note.",
    features: [
      "Personalized Movie Premiere Ticket with Date & Name",
      "Cinematic 5-4-3-2-1 Audio-Visual Intro Countdown",
      "Memories Highlight Reel & Custom Photo Slideshow",
      "Interactive Popcorn & Celebration Animation Moments",
      "Heartfelt Director's Cut Letter & Note Section",
      "Instant Shareable Private Link for WhatsApp & Instagram",
      "Smooth 60fps Experience on all Mobile Browsers",
    ],
    previewImage: "/images/templates/birthday-premiere.png",
    badge: "950+ ordered",
    demoUrl: "https://birthday-premiere-website-template.vercel.app",
    demoNotice: "Preview Mode — Experience the movie-style premiere experience. When you order, your custom ticket details, names, photos, and letters are fully personalized.",
    editableFields: [
      { key: "starName", label: "Movie Star Name (Birthday Person)", placeholder: "e.g. Sneha", defaultValue: "Sneha", required: true },
      { key: "directorName", label: "Director Name (Your Name)", placeholder: "e.g. Abby", defaultValue: "Abby", required: true },
      { key: "showTitle", label: "Show Title", placeholder: "e.g. Saal Ka Sabse Bada Show", defaultValue: "Saal Ka Sabse Bada Show" },
      { key: "awardTitle", label: "Award Given", placeholder: "e.g. Best Human of the Year", defaultValue: "Best Human of the Year" },
      { key: "premiereDate", label: "Premiere Date & Time", placeholder: "e.g. 18 November • Prime Time", defaultValue: "18 November • Prime Time" },
      { key: "scriptMessage", label: "Director's Cut Personal Letter", placeholder: "Write an epic birthday wish letter...", defaultValue: "Roll camera, action. Today we celebrate the absolute main character of our lives. Here's to another blockbuster year full of happiness and wild adventures.", type: "textarea" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "cute-birthday",
    slug: "cute-birthday",
    name: "Cute Birthday Surprise",
    category: "Birthday & Celebrations",
    price: 99,
    originalPrice: 499,
    currency: "₹",
    ordersCount: 820,
    rating: 4.9,
    reviewsCount: 168,
    maxPhotos: 3,
    tagline: "Dreamy celebration microsite with confetti, cake-cutting ceremony, and photo carousel.",
    description:
      "A heartwarming, pastel-toned birthday celebration website loaded with charm. Features a playful landing reveal, custom emotional birthday letter, interactive cake-cutting ceremony, sweet background melodies, and polaroid photo cards to make their birthday unforgettable.",
    features: [
      "Magical Surprise Landing Reveal with Confetti",
      "Personalized Sender & Birthday Recipient Names",
      "Interactive Cake-Cutting & Candle Blowing Action",
      "Polaroid Memory Cards & Slideshow Section",
      "Sweet Celebration Background Melodies Included",
      "Heartfelt Personal Message & Wish Cards",
      "Super Lightweight & Instant Mobile WhatsApp Sharing",
    ],
    previewImage: "/images/templates/cute-birthday.png",
    badge: "800+ ordered",
    demoUrl: "https://cute-birthday-website-template-cuti.vercel.app",
    demoNotice: "Preview Mode — Test the dreamy animations, sound, and surprise reveal. When you order, your photos, messages, and names are placed seamlessly.",
    editableFields: [
      { key: "birthdayPersonName", label: "Birthday Person's Name", placeholder: "e.g. Aastha", defaultValue: "Aastha", required: true },
      { key: "senderName", label: "Your Name (Sender)", placeholder: "e.g. Abby", defaultValue: "Abby", required: true },
      { key: "birthdayDate", label: "Celebration Date", placeholder: "e.g. 24 October", defaultValue: "24 October" },
      { key: "loveLetter", label: "Special Birthday Letter", placeholder: "Write your custom sweet birthday message...", defaultValue: "Happy Birthday. Today is all about celebrating the most amazing soul in my world. May every wish you make today come true tenfold.", type: "textarea" },
      { key: "wishesCard1", label: "Wish Card 1", placeholder: "Default: Always keep smiling", defaultValue: "Always keep smiling that pure, heartwarming smile" },
      { key: "wishesCard2", label: "Wish Card 2", placeholder: "Default: May all your dreams come true", defaultValue: "May all your biggest dreams turn real this year" },
      { key: "wishesCard3", label: "Wish Card 3", placeholder: "Default: Endless happiness", defaultValue: "Endless happiness, good food, and unforgettable memories" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "cute-website-v2",
    slug: "cute-website-v2",
    name: "Cute Website v2 (secret.exe)",
    category: "Love & Relationships",
    price: 99,
    originalPrice: 499,
    currency: "₹",
    ordersCount: 1150,
    rating: 4.9,
    reviewsCount: 231,
    maxPhotos: 1,
    tagline: "Retro secret.exe password-locked love note with sweet interactive surprises.",
    description:
      "A nostalgic, retro computer aesthetic love website that feels like opening a classified love vault. The recipient enters a secret passcode or hint to unlock a charming digital love letter filled with animations, floating hearts, memories, and soft music.",
    features: [
      "Retro 'secret.exe' Password-Protected Digital Vault Intro",
      "Custom Secret Passcode / Hint Customized for Your Relationship",
      "Magical Unlock Reveal with Floating Hearts & Sweet Audio",
      "Heartfelt Romantic Letter & Interactive Cute Prompts",
      "Personalized Photo Memories & Cute Easter Eggs",
      "Works Seamlessly Across iPhone & Android Web Browsers",
      "Private Shareable Link Created Just for Your Person",
    ],
    previewImage: "/images/templates/cute-website-v2.png",
    badge: "1.1k+ ordered",
    demoUrl: "https://cute-website-v2-love-website-templa.vercel.app",
    demoNotice: "Preview Mode — Try unlocking secret.exe using the hint. When customized, you choose the passcode, names, and love note.",
    editableFields: [
      { key: "receiverName", label: "Recipient Name", placeholder: "e.g. My Cutie", defaultValue: "My Cutie", required: true },
      { key: "senderName", label: "Your Name (Sender)", placeholder: "e.g. Abby", defaultValue: "Abby", required: true },
      { key: "secretPassword", label: "Secret Unlock Password", placeholder: "e.g. iloveyou", defaultValue: "iloveyou" },
      { key: "passwordHint", label: "Hint Text Shown on Lockscreen", placeholder: "e.g. the three words I say most", defaultValue: "the three words I say most (iloveyou)" },
      { key: "recipientGreeting", label: "Screen 1 Greeting Headline", placeholder: "e.g. to the person who makes life softer", defaultValue: "to the person who makes life softer" },
      { key: "loveLetterText", label: "Romantic Letter in Screen 1", placeholder: "Write your heartfelt message here...", defaultValue: "Sometimes words aren't enough to say how lucky I am to have you. You bring peace to my chaos and joy to my everyday life.", type: "textarea" },
      { key: "stickyNotes", label: "Sticky Notes (5 Sweet Reasons)", placeholder: "e.g. Your laugh, late night talks...", defaultValue: "1. Your infectious laugh • 2. How deeply you care • 3. Our late night talks • 4. Your warm hugs • 5. Just being you" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "cute-apology",
    slug: "cute-apology",
    name: "Cute Apology Website",
    category: "Love & Relationships",
    price: 99,
    originalPrice: 499,
    currency: "₹",
    ordersCount: 2150,
    rating: 5.0,
    reviewsCount: 480,
    maxPhotos: 1,
    tagline: "The viral interactive cute apology website with sweet animations, romantic music, and heartfelt letters.",
    description:
      "A heartwarming and delightfully interactive digital letter to melt hearts and say sorry with cuteness. Includes custom names, romantic audio that autoplays softly, interactive questions with playful animations, and your own personalized message.",
    features: [
      "Personalized Sender & Receiver Names",
      "Interactive 'Forgive Me?' cute Yes/No animations",
      "Soft romantic background music (included & customizable)",
      "Optional personal photo inclusion",
      "Your custom emotional apology / love note",
      "Instant shareable private link for WhatsApp & Instagram",
      "Sub-second mobile load time on all iOS & Android devices",
    ],
    previewImage: "/images/templates/cute-apology.png",
    badge: "2.1k+ ordered",
    demoUrl: "/templates/cute-apology/index.html",
    demoNotice: "Preview Mode — This demo shows the live animations and music. When you order, we customize all names, photos, and messages for you.",
    editableFields: [
      { key: "receiverName", label: "Their Name (Person you're apologizing to)", placeholder: "e.g. Sneha", defaultValue: "Sneha", required: true },
      { key: "senderName", label: "Your Name (Sender)", placeholder: "e.g. Rahul", defaultValue: "Rahul", required: true },
      { key: "customMessage", label: "Heartfelt Apology Note", placeholder: "Write your emotional apology message here...", defaultValue: "I know I upset you, and a sorry over text felt too small. So I made you this tiny website instead, to steal at least one smile from you 🤍", type: "textarea" },
      { key: "cuteQuestion", label: "Interactive 'Forgive Me?' Text", placeholder: "e.g. Will you forgive me?", defaultValue: "Will you forgive your silly cutie?" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: true,
      customMessage: true,
    },
  },
  {
    id: "moonlit-sakura-bouquet",
    slug: "moonlit-sakura-bouquet",
    name: "Moonlit Sakura Digital Bouquet",
    category: "Bouquets & Gifts",
    price: 49,
    originalPrice: 199,
    currency: "₹",
    ordersCount: 640,
    rating: 4.9,
    reviewsCount: 142,
    maxPhotos: 0,
    tagline: "Animated ASCII cherry blossom bouquet under a glowing moon with a personal dedication note.",
    description:
      "A poetic digital flower gift crafted with 450 animated ASCII art frames of glowing cherry blossoms, falling petals, and a silk purple ribbon under moonlight. Ideal for a sweet surprise, apology, birthday wish, or 'just because' moment.",
    features: [
      "450-Frame Smooth 30fps Moonlit Sakura ASCII Bouquet Animation",
      "Interactive Pause & Replay Controls for Desktop & Mobile",
      "Personalized Sender Name, Recipient Name & Custom Note",
      "Custom Title & Dedication Link Shareable on WhatsApp",
      "Instant Sub-Second Load with Lightweight WebP Frames",
    ],
    previewImage: "/images/templates/digital-bouquet.png",
    badge: "New • ₹49 Gift",
    demoUrl: "https://codewithabby07.github.io/moonlit-sakura/",
    demoNotice: "Preview Mode — Watch the Moonlit Sakura bouquet bloom live. When you order, your recipient name, sender signature, and dedication note are personalized.",
    editableFields: [
      { key: "receiverName", label: "Recipient's Name (For whom?)", placeholder: "e.g. Ananya", defaultValue: "Ananya", required: true },
      { key: "senderName", label: "Your Name (From)", placeholder: "e.g. Abby", defaultValue: "Abby", required: true },
      { key: "occasion", label: "Occasion / Header Line", placeholder: "e.g. A Digital Bouquet For You", defaultValue: "A Moonlit Bouquet For You" },
      { key: "bouquetNote", label: "Personal Dedication Note", placeholder: "Write a short heartfelt note to pair with your bouquet...", defaultValue: "Sending you cherry blossoms that never fade. Hope this brings a quiet smile to your day.", type: "textarea" },
    ],
    customizationFields: {
      senderName: true,
      receiverName: true,
      photoChange: false,
      customMessage: true,
    },
  },
];

export function getTemplateBySlug(slug: string): WebsiteTemplate | undefined {
  return templates.find((t) => t.slug === slug || t.id === slug);
}
