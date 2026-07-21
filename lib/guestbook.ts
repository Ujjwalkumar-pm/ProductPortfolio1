// Guestbook domain: types, avatar/sticker catalogs (public paths), username
// generator, and the seeded filler profiles — ported from the Y2K export.

export interface Decoration {
  id: string;
  src: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export interface ProfileData {
  id: string;
  username: string;
  mood: string;
  quote: string;
  likes: string;
  bffs?: string;
  song: string;
  status: string;
  photo?: string;
  decorations?: Decoration[];
  addedAt?: number;
  isOwner?: boolean;
  seeded?: boolean;
}

const y2k = (n: string) => `/y2k/${n}.png`;

export const AVATARS = [
  "1-1", "2-1", "3-1", "4-1", "5", "6", "7", "8", "9", "10", "11", "12",
  "1-5", "2-5", "3-5", "4-5", "5-3", "6-3", "9-2", "11-2", "12-2", "13-2",
  "14-2", "15-2", "16-2", "17-1", "18-2", "19-2", "20-2", "21-2", "22-2",
  "23-2", "24-2", "25-1",
].map(y2k);

export const STICKERS = [
  "1-3", "2-3", "3-3", "4-3", "5-1", "6-1", "7-1", "8-1", "9-1", "10-1",
  "11-1", "12-1", "13-1", "14-1", "15-1", "16-1", "18-1", "19-1", "20-1",
  "21-1", "22-1", "23-1", "24-1", "25", "26", "27", "28", "29", "30", "31",
  "butterfly-1", "phone-1", "y2k-1",
].map(y2k);

export const FALLBACK_AVATARS = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12",
  "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24",
].map(y2k);

export const STATUS_OPTIONS = [
  { id: "online", dot: "#00cc55" },
  { id: "away", dot: "#ffd700" },
  { id: "busy", dot: "#ff3333" },
  { id: "idle", dot: "#ff8800" },
  { id: "invisible", dot: "#888" },
];

export function hashString(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

export function fallbackFor(id: string) {
  return FALLBACK_AVATARS[hashString(id) % FALLBACK_AVATARS.length];
}

const PREFIXES = ["xXx", "~*~", "l33t", "emo_", "scene_", "xx_", "its_", "ur_", "the_real_", ""];
const NAMES = [
  "Angel", "Shadow", "Star", "Dream", "Darkness", "Butterfly", "Princess",
  "Phoenix", "Raven", "Storm", "Chaos", "Destiny", "Crystal", "Jade",
  "Blaze", "Viper", "Ghost", "Eclipse", "Nightmare", "Starlight",
];
const SUFFIXES = ["xXx", "_XO", "lol", "2003", "666", "_emo", "_scene", "~*~", "_babe", ""];
const LEET: Record<string, string> = { a: "4", e: "3", i: "1", o: "0", s: "5", t: "7" };

function leet(s: string): string {
  return s.toLowerCase().split("").map((c) => (Math.random() > 0.6 ? LEET[c] || c : c)).join("");
}

export function generateUsername(): string {
  const prefix = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const suffix = SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)];
  const useLeet = Math.random() > 0.5;
  return prefix + (useLeet ? leet(name) : name) + suffix;
}

// Client-side filler so the wall never looks empty; merged under real rows.
export const SEEDED_PROFILES: ProfileData[] = [
  {
    id: "seed-darkangel",
    username: "xXxDarkAngelxXx",
    mood: "emo",
    quote: "pain is just love turned inside out... nobody understands me",
    status: "away",
    likes: "black eyeliner, rainy days, my chemical romance",
    song: "Welcome to the Black Parade",
    photo: y2k("1-1"),
    seeded: true,
  },
  {
    id: "seed-butterfly",
    username: "~*~ButterflySoul~*~",
    mood: "luvin life",
    quote: "live laugh love lmao stay positive bb ily 💕",
    status: "online",
    likes: "glitter, butterflies, pink everything, flip phones",
    song: "Since U Been Gone – Kelly Clarkson",
    photo: y2k("2-1"),
    seeded: true,
  },
  {
    id: "seed-haxor",
    username: "l33tHax0r_2003",
    mood: "1337",
    quote: "i hacked ur heart lol jk... or did i ;)",
    status: "online",
    likes: "linux, aim bots, counterstrike, diet mountain dew",
    song: "Harder Better Faster Stronger – Daft Punk",
    photo: y2k("3-1"),
    seeded: true,
  },
  {
    id: "seed-scenequeen",
    username: "scene_queen_XO",
    mood: "iconic",
    quote: "bow down 2 the scene queen ✦ u wish u were me",
    status: "online",
    likes: "side bangs, band tees, hot topic, neon everything",
    song: "Sugar We're Goin Down – Fall Out Boy",
    photo: y2k("4-1"),
    seeded: true,
  },
  {
    id: "seed-twilight",
    username: "TwiLightDream3r",
    mood: "mystical af",
    quote: "i believe in magic and shooting stars ✨ dont u dare crush my dreams",
    status: "busy",
    likes: "horoscopes, crystal balls, the moon, incense",
    song: "Gravity – Sara Bareilles",
    photo: y2k("5"),
    seeded: true,
  },
  {
    id: "seed-skater",
    username: "skaterXboi99",
    mood: "hardcore",
    quote: "sk8 or die. this is my life and u cant stop me",
    status: "online",
    likes: "skating, linkin park, baggy jeans, energy drinks",
    song: "In the End – Linkin Park",
    photo: y2k("6"),
    seeded: true,
  },
  {
    id: "seed-bored",
    username: "iM_50_BoReD_rn",
    mood: "zzz",
    quote: "school is literally pointless why cant we just be online 24/7",
    status: "idle",
    likes: "naps, AIM, snacks, doing nothing",
    song: "Float On – Modest Mouse",
    photo: y2k("7"),
    seeded: true,
  },
  {
    id: "seed-princess",
    username: "xo_princ355_xo",
    mood: "luvstruck",
    quote: "u had me at aim messenger 💕 add me or else",
    status: "online",
    likes: "pink, sparkles, boy bands, lip gloss",
    song: "Toxic – Britney Spears",
    photo: y2k("8"),
    seeded: true,
  },
];
