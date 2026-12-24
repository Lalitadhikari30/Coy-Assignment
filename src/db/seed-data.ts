/**
 * Server-only seed dataset for coy-discover.
 * Never import this file from any Client Component.
 *
 * Contains 36 fictional adult profiles (ages 19–25) with Indian names,
 * cities, and colleges. 10 profiles are seeded into `incoming_likes`.
 *
 * Demo note: For reviewer convenience, 2 of the first 5 feed profiles
 * (sort_order 2 and 4: Rohan and Kabir) are placed in `INCOMING_LIKER_IDS`.
 * This arrangement lives strictly here in the seed data; the feed query
 * never reads or depends on `incoming_likes`.
 */

if (typeof window !== "undefined") {
  throw new Error("seed-data.ts is server-only and must not be imported on the client.");
}

export interface SeedProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  city: string;
  college: string;
  interests: string[];
  photoUrl: string;
  sortOrder: number;
  avatarStyle: {
    bg: string;
    accent: string;
    skin: string;
    hair: string;
    hairStyle: "short" | "wavy" | "long" | "bun" | "curly" | "bob" | "parted" | "ponytail";
    outfit: string;
    glasses?: boolean;
    earrings?: boolean;
    expression: "smile" | "grin" | "warm";
  };
}

const RAW_PROFILES: Omit<SeedProfile, "photoUrl" | "sortOrder">[] = [
  {
    id: "p01",
    name: "Ananya",
    age: 21,
    bio: "Film photography, matcha walks, and late-night diner pancakes.",
    city: "Delhi",
    college: "Delhi University",
    interests: ["Film", "Matcha", "Indie gigs", "Thrift"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FF3D7F", skin: "#D9A077", hair: "#1F1B24", hairStyle: "long", outfit: "#FFF7F0", expression: "grin" },
  },
  {
    id: "p02",
    name: "Rohan",
    age: 22,
    bio: "Building terrible robots, hunting down vada pav, and playing acoustic badly.",
    city: "Mumbai",
    college: "IIT Bombay",
    interests: ["Robotics", "Acoustic", "Running", "Chai"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FFE85C", skin: "#C88E63", hair: "#18151C", hairStyle: "short", outfit: "#2C3E50", glasses: true, expression: "smile" },
  },
  {
    id: "p03",
    name: "Meera",
    age: 20,
    bio: "Sketchbook always in my tote. Will drag you to every weekend flea market.",
    city: "Bengaluru",
    college: "Christ University",
    interests: ["Sketching", "Flea markets", "Filter coffee", "Poetry"],
    avatarStyle: { bg: "#FFE85C", accent: "#FF3D7F", skin: "#C98D67", hair: "#1C1720", hairStyle: "bun", outfit: "#7B61FF", earrings: true, expression: "warm" },
  },
  {
    id: "p04",
    name: "Kabir",
    age: 22,
    bio: "Architecture senior, vinyl collector, and always down for late-night ramen.",
    city: "Delhi",
    college: "DTU",
    interests: ["Vinyl", "Architecture", "Ramen", "Cycling"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FF3D7F", skin: "#B57952", hair: "#151218", hairStyle: "curly", outfit: "#3D6B4F", expression: "grin" },
  },
  {
    id: "p05",
    name: "Diya",
    age: 21,
    bio: "Economics nerd by day, horror movie marathon host by night.",
    city: "Sonipat",
    college: "Ashoka University",
    interests: ["Cinema", "Reading", "Badminton", "Baking"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FFE85C", skin: "#E0AE88", hair: "#211A24", hairStyle: "bob", outfit: "#141418", expression: "warm" },
  },
  {
    id: "p06",
    name: "Arjun",
    age: 23,
    bio: "Trying every dosa joint in town and taking too many blurry sunset photos.",
    city: "Chennai",
    college: "IIT Madras",
    interests: ["Dosa", "Sunsets", "Tennis", "Jazz"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FF3D7F", skin: "#AD704B", hair: "#141218", hairStyle: "parted", outfit: "#FFE85C", glasses: true, expression: "smile" },
  },
  {
    id: "p07",
    name: "Riya",
    age: 20,
    bio: "Design student who treats Spotify playlists like a serious academic pursuit.",
    city: "Delhi",
    college: "NSUT",
    interests: ["Playlists", "Graphic design", "Cafes", "Anime"],
    avatarStyle: { bg: "#FFE85C", accent: "#E8DDFB", skin: "#D59C72", hair: "#1E1924", hairStyle: "wavy", outfit: "#FF3D7F", earrings: true, expression: "grin" },
  },
  {
    id: "p08",
    name: "Siddharth",
    age: 24,
    bio: "Grad student fueled by masala chai, trekking maps, and sci-fi paperbacks.",
    city: "Hyderabad",
    college: "IIIT Hyderabad",
    interests: ["Trekking", "Sci-fi", "Board games", "Chai"],
    avatarStyle: { bg: "#FFE4EE", accent: "#141418", skin: "#C58960", hair: "#17141C", hairStyle: "short", outfit: "#4A6FA5", expression: "warm" },
  },
  {
    id: "p09",
    name: "Nisha",
    age: 22,
    bio: "Plant mom with four surviving succulents and strong opinions on momos.",
    city: "Kolkata",
    college: "Jadavpur University",
    interests: ["Plants", "Momos", "Theatre", "Journaling"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FF3D7F", skin: "#CE936A", hair: "#19141E", hairStyle: "ponytail", outfit: "#2E8B57", expression: "smile" },
  },
  {
    id: "p10",
    name: "Dev",
    age: 22,
    bio: "Open-source contributor who still prefers paper maps on road trips.",
    city: "Delhi",
    college: "IPU",
    interests: ["Road trips", "Open source", "Coffee", "Photography"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FFE85C", skin: "#C3875F", hair: "#1B1620", hairStyle: "curly", outfit: "#2F4858", glasses: true, expression: "smile" },
  },
  {
    id: "p11",
    name: "Kavya",
    age: 21,
    bio: "Classical dancer by training, chaotic karaoke enthusiast by choice.",
    city: "Pune",
    college: "Fergusson College",
    interests: ["Dance", "Karaoke", "Art museums", "Biryani"],
    avatarStyle: { bg: "#FFE85C", accent: "#FF3D7F", skin: "#D89F75", hair: "#17131B", hairStyle: "long", outfit: "#5D3FD3", earrings: true, expression: "grin" },
  },
  {
    id: "p12",
    name: "Vikram",
    age: 23,
    bio: "Weekend footballer, weekday product intern. Will always share my fries.",
    city: "Mumbai",
    college: "NMIMS",
    interests: ["Football", "Podcasts", "Street food", "F1"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FFE85C", skin: "#B87C55", hair: "#16131A", hairStyle: "short", outfit: "#E05A47", expression: "grin" },
  },
  {
    id: "p13",
    name: "Tanvi",
    age: 20,
    bio: "Bookshop lurker looking for someone to swap annotated novels with.",
    city: "Pune",
    college: "Symbiosis",
    interests: ["Books", "Vintage", "Cold brew", "Writing"],
    avatarStyle: { bg: "#FFE4EE", accent: "#E8DDFB", skin: "#DFAF8B", hair: "#241C24", hairStyle: "bob", outfit: "#6B5B95", glasses: true, expression: "warm" },
  },
  {
    id: "p14",
    name: "Karan",
    age: 24,
    bio: "Trying to cook every regional curry without setting off the hostel alarm.",
    city: "Chandigarh",
    college: "Panjab University",
    interests: ["Cooking", "Cycling", "Stand-up", "Cricket"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FF3D7F", skin: "#C98F67", hair: "#19161D", hairStyle: "parted", outfit: "#1D3557", expression: "smile" },
  },
  {
    id: "p15",
    name: "Aisha",
    age: 21,
    bio: "Biotech major who cries at dog reels and collects oversized hoodies.",
    city: "Bengaluru",
    college: "PES University",
    interests: ["Dogs", "Thrifting", "K-dramas", "Baking"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FF3D7F", skin: "#D39970", hair: "#1A151E", hairStyle: "wavy", outfit: "#FF3D7F", expression: "grin" },
  },
  {
    id: "p16",
    name: "Pranav",
    age: 22,
    bio: "Chess club captain and undisputed Mario Kart champion of Block C.",
    city: "Pilani",
    college: "BITS Pilani",
    interests: ["Chess", "Mario Kart", "Jazz", "Astronomy"],
    avatarStyle: { bg: "#FFE85C", accent: "#141418", skin: "#BA7F58", hair: "#141217", hairStyle: "short", outfit: "#2B2D42", glasses: true, expression: "warm" },
  },
  {
    id: "p17",
    name: "Ishita",
    age: 23,
    bio: "UX researcher with a camera roll that is 80% campus cats and clouds.",
    city: "Ahmedabad",
    college: "NID Ahmedabad",
    interests: ["UX design", "Cats", "Pottery", "Tea"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FFE85C", skin: "#D79E74", hair: "#1C1722", hairStyle: "bun", outfit: "#457B9D", earrings: true, expression: "smile" },
  },
  {
    id: "p18",
    name: "Aryan",
    age: 21,
    bio: "Guitarist in a garage band that has played exactly one terrace gig.",
    city: "Jaipur",
    college: "MNIT Jaipur",
    interests: ["Guitar", "Indie rock", "Skateboarding", "Coffee"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FF3D7F", skin: "#C78B62", hair: "#17141B", hairStyle: "curly", outfit: "#FF6B6B", expression: "grin" },
  },
  {
    id: "p19",
    name: "Sneha",
    age: 22,
    bio: "Late riser, early snack-finder, and loyal defender of pineapple pizza.",
    city: "Kochi",
    college: "CUSAT",
    interests: ["Beaches", "Cooking", "Movies", "Yoga"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FFE85C", skin: "#B0744F", hair: "#151118", hairStyle: "long", outfit: "#FFE85C", expression: "warm" },
  },
  {
    id: "p20",
    name: "Nikhil",
    age: 25,
    bio: "MBA survivor who still lights up at a good trivia night.",
    city: "Ahmedabad",
    college: "IIM Ahmedabad",
    interests: ["Trivia", "Running", "History", "Filter coffee"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FF3D7F", skin: "#C3875E", hair: "#19151C", hairStyle: "parted", outfit: "#334155", expression: "smile" },
  },
  {
    id: "p21",
    name: "Priya",
    age: 20,
    bio: "Psychology undergrad who promises not to psychoanalyze you on day one.",
    city: "Mumbai",
    college: "St. Xavier's Mumbai",
    interests: ["Psychology", "Baking", "Pilates", "Podcasts"],
    avatarStyle: { bg: "#FFE85C", accent: "#E8DDFB", skin: "#DCA77F", hair: "#1D1722", hairStyle: "ponytail", outfit: "#E11D48", earrings: true, expression: "grin" },
  },
  {
    id: "p22",
    name: "Aditya",
    age: 23,
    bio: "Formula 1 nerd, amateur espresso dialer, and solid parallel parker.",
    city: "Delhi",
    college: "IIT Delhi",
    interests: ["F1", "Espresso", "Tech", "Squash"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FFE85C", skin: "#C88E65", hair: "#151218", hairStyle: "short", outfit: "#0F766E", glasses: true, expression: "smile" },
  },
  {
    id: "p23",
    name: "Zoya",
    age: 21,
    bio: "Fashion media student chasing golden hour around Old Delhi alleys.",
    city: "Delhi",
    college: "NIFT Delhi",
    interests: ["Fashion", "Photography", "Chaat", "Magazines"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FF3D7F", skin: "#D9A178", hair: "#18131D", hairStyle: "wavy", outfit: "#141418", earrings: true, expression: "warm" },
  },
  {
    id: "p24",
    name: "Rahul",
    age: 22,
    bio: "Mechanical engineer who fixes bicycles and ruins Wordle streaks.",
    city: "Kanpur",
    college: "IIT Kanpur",
    interests: ["Cycling", "Wordle", "Camping", "Rock music"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FF3D7F", skin: "#B97D56", hair: "#17141B", hairStyle: "short", outfit: "#D97706", expression: "grin" },
  },
  {
    id: "p25",
    name: "Shreya",
    age: 19,
    bio: "First-year drama club kid surviving purely on canteen maggi and ambition.",
    city: "Bengaluru",
    college: "Mount Carmel College",
    interests: ["Theatre", "Maggi", "Painting", "Musicals"],
    avatarStyle: { bg: "#FFE85C", accent: "#FF3D7F", skin: "#D49B72", hair: "#1B1620", hairStyle: "bob", outfit: "#7C3AED", expression: "grin" },
  },
  {
    id: "p26",
    name: "Varun",
    age: 24,
    bio: "Low-key marathon runner who signs up for races just for the free banana.",
    city: "Bengaluru",
    college: "RVCE",
    interests: ["Running", "Pancakes", "Design", "Travel"],
    avatarStyle: { bg: "#F4F1FA", accent: "#E8DDFB", skin: "#C2865E", hair: "#151218", hairStyle: "curly", outfit: "#2563EB", expression: "warm" },
  },
  {
    id: "p27",
    name: "Aditi",
    age: 22,
    bio: "Environmental science major who gets weirdly excited about rainstorms.",
    city: "Pune",
    college: "SPPU",
    interests: ["Nature", "Monsoon", "Gardening", "Documentaries"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FFE85C", skin: "#CE936A", hair: "#1E1823", hairStyle: "long", outfit: "#16A34A", expression: "smile" },
  },
  {
    id: "p28",
    name: "Kunal",
    age: 21,
    bio: "Film society treasurer. Tell me your comfort movie and I'll judge gently.",
    city: "Kolkata",
    college: "Presidency University",
    interests: ["Films", "Writing", "Fountain pens", "Tea"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FFE85C", skin: "#BC815A", hair: "#16131A", hairStyle: "parted", outfit: "#9F1239", glasses: true, expression: "warm" },
  },
  {
    id: "p29",
    name: "Neha",
    age: 23,
    bio: "Speech debater turned quiet watercolor painter on Sunday mornings.",
    city: "Delhi",
    college: "Miranda House",
    interests: ["Watercolor", "Debate", "Brunch", "Museums"],
    avatarStyle: { bg: "#FFE85C", accent: "#FF3D7F", skin: "#DCAA83", hair: "#1C1722", hairStyle: "bun", outfit: "#0EA5E9", earrings: true, expression: "smile" },
  },
  {
    id: "p30",
    name: "Harsh",
    age: 22,
    bio: "Data science student trying to convince friends that bouldering counts as cardio.",
    city: "Hyderabad",
    college: "BITS Hyderabad",
    interests: ["Bouldering", "Stats", "Biryani", "Synthwave"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FF3D7F", skin: "#B67A53", hair: "#151218", hairStyle: "short", outfit: "#141418", expression: "grin" },
  },
  {
    id: "p31",
    name: "Pooja",
    age: 21,
    bio: "Law student who reads fiction to escape footnotes and loves ice cream year-round.",
    city: "Lucknow",
    college: "RMLNLU",
    interests: ["Ice cream", "Fiction", "Walks", "Classical"],
    avatarStyle: { bg: "#FFE4EE", accent: "#E8DDFB", skin: "#D79E74", hair: "#19141E", hairStyle: "wavy", outfit: "#9333EA", expression: "warm" },
  },
  {
    id: "p32",
    name: "Manav",
    age: 24,
    bio: "Product designer obsessed with typography, clean icons, and crispy dosas.",
    city: "Mumbai",
    college: "IDC IIT Bombay",
    interests: ["Typography", "Dosa", "Skate", "Indie"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FFE85C", skin: "#C78B62", hair: "#18141D", hairStyle: "curly", outfit: "#F59E0B", glasses: true, expression: "smile" },
  },
  {
    id: "p33",
    name: "Sanya",
    age: 20,
    bio: "Journalism major who always has a neighborhood bakery recommendation ready.",
    city: "Delhi",
    college: "LSR College",
    interests: ["Bakeries", "Writing", "Cafes", "Crosswords"],
    avatarStyle: { bg: "#FFE85C", accent: "#FF3D7F", skin: "#DFAD86", hair: "#1D1823", hairStyle: "ponytail", outfit: "#FF3D7F", earrings: true, expression: "grin" },
  },
  {
    id: "p34",
    name: "Rishabh",
    age: 23,
    bio: "Hardware tinkerer making glowing desk lamps and decent cold coffee.",
    city: "Roorkee",
    college: "IIT Roorkee",
    interests: ["Electronics", "Cold coffee", "Hiking", "Memes"],
    avatarStyle: { bg: "#F4F1FA", accent: "#FF3D7F", skin: "#BF845C", hair: "#151218", hairStyle: "parted", outfit: "#059669", expression: "smile" },
  },
  {
    id: "p35",
    name: "Nandini",
    age: 22,
    bio: "Marine bio daydreamer who somehow ended up studying computer science.",
    city: "Chennai",
    college: "Anna University",
    interests: ["Oceans", "Coding", "Puzzles", "Smoothies"],
    avatarStyle: { bg: "#FFE4EE", accent: "#FFE85C", skin: "#B27550", hair: "#16121A", hairStyle: "long", outfit: "#0284C7", expression: "warm" },
  },
  {
    id: "p36",
    name: "Dhruv",
    age: 21,
    bio: "Basketball benchwarmer, sourdough beginner, and fan of quiet rooftop evenings.",
    city: "Jaipur",
    college: "Manipal Jaipur",
    interests: ["Basketball", "Baking", "Rooftops", "Lo-fi"],
    avatarStyle: { bg: "#E8DDFB", accent: "#FF3D7F", skin: "#CC9169", hair: "#18141D", hairStyle: "short", outfit: "#DB2777", expression: "grin" },
  },
];

export const SEED_PROFILES: SeedProfile[] = RAW_PROFILES.map((profile, index) => ({
  ...profile,
  photoUrl: `/avatars/${profile.id}.svg`,
  sortOrder: index + 1,
}));

/**
 * Exactly 10 profiles that have already liked the current user.
 * Includes p02 (Rohan) and p04 (Kabir) in the first 5 feed slots for demo convenience.
 */
export const INCOMING_LIKER_IDS: readonly string[] = [
  "p02",
  "p04",
  "p08",
  "p11",
  "p15",
  "p18",
  "p22",
  "p26",
  "p30",
  "p34",
];
