export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number | string;
  rating: string;
  duration?: string;
  quality?: string;
  audio?: string;
  badge?: string;
  description: string;
  backdropImage: string;
  posterImage: string;
  videoUrl?: string;
  cast?: string[];
  isExclusive?: boolean;
}

export const heroMovie: Movie = {
  id: 1,
  title: "Severance",
  genre: "Sci-Fi • Psychological Thriller",
  year: 2025,
  rating: "TV-MA",
  duration: "Season 2 Now Streaming",
  quality: "4K UHD",
  audio: "Dolby Atmos",
  badge: "minna tv | MINNA EXCLUSIVE",
  description:
    "Mark Scout leads a team at Lumon Industries, whose employees have undergone a severance procedure that surgically divides their memories between their work and personal lives. When a mysterious colleague appears outside of work, it begins a journey to discover the truth about their jobs.",
  backdropImage:
    "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&auto=format&fit=crop&q=85",
  posterImage:
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  cast: ["Adam Scott", "Patricia Arquette", "John Turturro", "Christopher Walken"],
  isExclusive: true,
};

export const trendingMovies: Movie[] = [
  {
    id: 101,
    title: "Severance",
    genre: "Sci-Fi • Psychological Thriller",
    year: 2025,
    rating: "TV-MA",
    quality: "4K Dolby Vision",
    audio: "Spatial Audio",
    badge: "New Season",
    description: "The daring experiment in work-life balance spirals deeper into the enigmatic core of Lumon.",
    backdropImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 102,
    title: "Silo",
    genre: "Dystopian • Mystery",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Dolby Atmos",
    badge: "Popular",
    description: "In a ruined and toxic future, thousands live in a giant underground silo governed by strict regulations.",
    backdropImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 103,
    title: "Slow Horses",
    genre: "Espionage • Dark Comedy",
    year: 2024,
    rating: "TV-MA",
    quality: "4K HDR",
    badge: "Award Winner",
    description: "A dysfunctional team of MI5 agents and their obnoxious boss defend England from sinister forces.",
    backdropImage: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 104,
    title: "Foundation",
    genre: "Sci-Fi • Space Opera",
    year: 2024,
    rating: "TV-14",
    quality: "4K Dolby Atmos",
    badge: "Epic Series",
    description: "A band of exiles struggle to save humanity and rebuild civilization amid the fall of the Galactic Empire.",
    backdropImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 105,
    title: "The Morning Show",
    genre: "Drama • Newsroom",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Dolby Vision",
    badge: "Trending",
    description: "An unapologetically candid look at the modern workplace through the lens of morning television.",
    backdropImage: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 106,
    title: "Dark Matter",
    genre: "Sci-Fi • Thriller",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Dolby Atmos",
    badge: "Must Watch",
    description: "A physicist is abducted into an alternate version of his life, embarking on a harrowing quest back.",
    backdropImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
  },
];

export const newPremieres: Movie[] = [
  {
    id: 201,
    title: "Presumed Innocent",
    genre: "Legal Thriller • Mystery",
    year: 2025,
    rating: "TV-MA",
    quality: "4K Dolby Atmos",
    badge: "New Release",
    description: "A horrific murder upends the Chicago Prosecuting Attorney’s office when one of its own is suspected.",
    backdropImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 202,
    title: "Ted Lasso: The Final Run",
    genre: "Comedy • Drama • Sports",
    year: 2025,
    rating: "TV-MA",
    quality: "4K Spatial Audio",
    badge: "Exclusive",
    description: "An American college football coach heads to London to manage a struggling British football club.",
    backdropImage: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 203,
    title: "Masters of the Air",
    genre: "Action • War Drama",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Dolby Vision",
    badge: "Limited Series",
    description: "During World War II, airmen risk their lives with the 100th Bomb Group, a brotherhood forged by courage.",
    backdropImage: "https://images.unsplash.com/photo-1519074069444-1ba4ea16e848?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1519074069444-1ba4ea16e848?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 204,
    title: "Hijack: Season 2",
    genre: "Action • Suspense",
    year: 2025,
    rating: "TV-MA",
    quality: "4K Dolby Atmos",
    badge: "Premiere",
    description: "A fast-paced thriller that follows the journey of a hijacked plane as it makes its way to London.",
    backdropImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 205,
    title: "Bad Sisters",
    genre: "Dark Comedy • Thriller",
    year: 2025,
    rating: "TV-MA",
    quality: "4K HDR",
    badge: "New Episodes",
    description: "The tight-knit Garvey sisters have always looked out for each other. When their brother-in-law winds up dead, secrets unfold.",
    backdropImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 206,
    title: "Sugar",
    genre: "Neo-Noir • Mystery",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Dolby Vision",
    badge: "Minna Original",
    description: "An enigmatic private investigator struggles with his own personal demons while investigating a legendary Hollywood mogul's missing granddaughter.",
    backdropImage: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=800&auto=format&fit=crop&q=80",
  },
];

export const minnaOriginals: Movie[] = [
  {
    id: 301,
    title: "Constellation",
    genre: "Psychological Sci-Fi",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Atmos",
    badge: "Exclusive",
    description: "An astronaut returns to Earth after a disaster in space only to discover that key parts of her life seem to be missing.",
    backdropImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 302,
    title: "For All Mankind",
    genre: "Alternative History • Sci-Fi",
    year: 2025,
    rating: "TV-MA",
    quality: "4K Dolby Vision",
    badge: "Flagship",
    description: "Explore what would have happened if the global space race had never ended.",
    backdropImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 303,
    title: "Shrinking",
    genre: "Comedy • Mental Health",
    year: 2025,
    rating: "TV-MA",
    quality: "4K Spatial Audio",
    badge: "Fan Favorite",
    description: "A grieving therapist starts to tell his clients exactly what he thinks, with surprising results.",
    backdropImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 304,
    title: "Black Bird",
    genre: "Crime Drama • Biopic",
    year: 2024,
    rating: "TV-MA",
    quality: "4K Dolby Atmos",
    badge: "Emmy Winner",
    description: "To commute a 10-year prison sentence, Jimmy Keene must elicit a confession from a suspected serial killer.",
    backdropImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    posterImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
  },
];

// Flat list for search indexing
export const allCatalogMovies: Movie[] = [
  heroMovie,
  ...trendingMovies,
  ...newPremieres,
  ...minnaOriginals,
].filter((movie, index, self) => index === self.findIndex((m) => m.id === movie.id));