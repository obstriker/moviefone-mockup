import { Movie, nowPlayingMovies, comingSoonMovies, trendingMovies, featuredMovie } from '@/data/movies';

// All movies combined for searching
export const allMovies: Movie[] = [
  featuredMovie,
  ...nowPlayingMovies,
  ...comingSoonMovies.filter(m => m.id !== featuredMovie.id),
  ...trendingMovies.filter(m =>
    !nowPlayingMovies.find(n => n.id === m.id) &&
    !comingSoonMovies.find(c => c.id === m.id) &&
    m.id !== featuredMovie.id
  ),
];

// NLP parsing types
export interface ParsedQuery {
  originalQuery: string;
  keywords: string[];
  genres: string[];
  years: { min?: number; max?: number; exact?: number };
  rating: { min?: number; max?: number };
  duration: { min?: number; max?: number }; // in minutes
  moods: string[];
  actors: string[];
  studios: string[];
  status: ('now-playing' | 'coming-soon' | 'released')[];
  sortBy: 'relevance' | 'rating' | 'year' | 'title';
  sortOrder: 'asc' | 'desc';
  interpretation: string;
}

// Genre mappings (including synonyms and related terms)
const genreMappings: Record<string, string[]> = {
  'Action': ['action', 'fighting', 'explosive', 'combat', 'battles', 'chase'],
  'Adventure': ['adventure', 'exploration', 'journey', 'quest', 'expedition'],
  'Animation': ['animation', 'animated', 'cartoon', 'anime', 'pixar', 'disney animated'],
  'Comedy': ['comedy', 'funny', 'hilarious', 'humor', 'laugh', 'comedic', 'jokes'],
  'Crime': ['crime', 'criminal', 'heist', 'robbery', 'gangster', 'mafia'],
  'Documentary': ['documentary', 'doc', 'real', 'nonfiction', 'true story'],
  'Drama': ['drama', 'dramatic', 'emotional', 'moving', 'touching', 'heartfelt'],
  'Family': ['family', 'kids', 'children', 'family-friendly', 'kid-friendly', 'for kids'],
  'Fantasy': ['fantasy', 'magical', 'magic', 'mythical', 'fairy tale', 'enchanted'],
  'Gothic': ['gothic', 'dark', 'gloomy', 'victorian'],
  'Horror': ['horror', 'scary', 'frightening', 'terrifying', 'spooky', 'creepy', 'halloween'],
  'Musical': ['musical', 'music', 'singing', 'songs', 'broadway'],
  'Mystery': ['mystery', 'mysterious', 'whodunit', 'detective', 'puzzle'],
  'Romance': ['romance', 'romantic', 'love', 'love story', 'relationship'],
  'Sci-Fi': ['sci-fi', 'scifi', 'science fiction', 'futuristic', 'space', 'aliens', 'robots'],
  'Superhero': ['superhero', 'superheroes', 'marvel', 'dc', 'avengers', 'comic book'],
  'Thriller': ['thriller', 'suspense', 'suspenseful', 'tense', 'edge of seat'],
  'Western': ['western', 'cowboy', 'wild west'],
};

// Mood/tone mappings
const moodMappings: Record<string, string[]> = {
  'dark': ['dark', 'gritty', 'noir', 'bleak', 'somber'],
  'light': ['light', 'lighthearted', 'uplifting', 'feel-good', 'wholesome'],
  'intense': ['intense', 'gripping', 'edge-of-seat', 'nail-biting'],
  'epic': ['epic', 'grand', 'spectacular', 'massive', 'blockbuster'],
  'indie': ['indie', 'independent', 'arthouse', 'art house', 'artistic'],
  'classic': ['classic', 'timeless', 'legendary', 'iconic'],
  'new': ['new', 'recent', 'latest', 'fresh', 'just released'],
};

// Time period patterns
const yearPatterns = [
  { pattern: /(\d{4})s?/g, type: 'exact' as const },
  { pattern: /from\s+(\d{4})/gi, type: 'min' as const },
  { pattern: /after\s+(\d{4})/gi, type: 'min' as const },
  { pattern: /before\s+(\d{4})/gi, type: 'max' as const },
  { pattern: /until\s+(\d{4})/gi, type: 'max' as const },
  { pattern: /between\s+(\d{4})\s+and\s+(\d{4})/gi, type: 'range' as const },
];

// Rating patterns
const ratingPatterns = [
  { pattern: /(?:rated?\s+)?(\d+(?:\.\d+)?)\s*(?:\/\s*10|stars?|out of 10)?(?:\s+or\s+(?:higher|better|above))?/gi, type: 'min' as const },
  { pattern: /(?:at least|minimum|over|above)\s+(\d+(?:\.\d+)?)/gi, type: 'min' as const },
  { pattern: /(?:highly rated|top rated|best|highest rated)/gi, type: 'high' as const },
  { pattern: /(?:good|decent)/gi, type: 'good' as const },
];

// Duration patterns
const durationPatterns = [
  { pattern: /(?:under|less than|shorter than)\s+(\d+)\s*(?:hours?|hrs?|h)/gi, type: 'max' as const, unit: 'hours' },
  { pattern: /(?:over|more than|longer than)\s+(\d+)\s*(?:hours?|hrs?|h)/gi, type: 'min' as const, unit: 'hours' },
  { pattern: /(?:under|less than|shorter than)\s+(\d+)\s*(?:minutes?|mins?|m)/gi, type: 'max' as const, unit: 'minutes' },
  { pattern: /(?:short|quick|brief)\s+(?:movies?|films?)?/gi, type: 'short' as const },
  { pattern: /(?:long|lengthy|epic)\s+(?:movies?|films?)?/gi, type: 'long' as const },
];

// Status patterns
const statusPatterns = [
  { pattern: /(?:now playing|in theaters?|currently showing|out now)/gi, status: 'now-playing' as const },
  { pattern: /(?:coming soon|upcoming|future|not yet released)/gi, status: 'coming-soon' as const },
  { pattern: /(?:already released|out|available)/gi, status: 'released' as const },
];

// Sort patterns
const sortPatterns = [
  { pattern: /(?:sort(?:ed)?\s+by\s+)?(?:highest|best)\s+(?:rated|rating)/gi, sortBy: 'rating' as const, order: 'desc' as const },
  { pattern: /(?:sort(?:ed)?\s+by\s+)?(?:lowest)\s+(?:rated|rating)/gi, sortBy: 'rating' as const, order: 'asc' as const },
  { pattern: /(?:sort(?:ed)?\s+by\s+)?(?:newest|most recent|latest)/gi, sortBy: 'year' as const, order: 'desc' as const },
  { pattern: /(?:sort(?:ed)?\s+by\s+)?(?:oldest|classic)/gi, sortBy: 'year' as const, order: 'asc' as const },
  { pattern: /(?:sort(?:ed)?\s+by\s+)?(?:alphabetical|a-z)/gi, sortBy: 'title' as const, order: 'asc' as const },
];

// Known actors from our dataset
const knownActors = [
  'ginnifer goodwin', 'jason bateman', 'ke huy quan', 'bill skarsgård', 'lily-rose depp',
  'nicholas hoult', 'willem dafoe', 'ben schwartz', 'jim carrey', 'keanu reeves',
  'aaron pierre', 'cynthia erivo', 'ariana grande', 'anthony mackie', 'harrison ford',
  'florence pugh', 'sebastian stan', 'rachel zegler', 'gal gadot', 'pedro pascal',
  'vanessa kirby', 'timothée chalamet', 'zendaya', 'austin butler'
];

// Known studios
const knownStudios = [
  'disney', 'marvel', 'warner bros', 'paramount', 'universal', 'focus features',
  'pixar', 'dreamworks', 'sony', 'lionsgate', 'a24'
];

export function parseNaturalLanguageQuery(query: string): ParsedQuery {
  const normalizedQuery = query.toLowerCase().trim();
  const result: ParsedQuery = {
    originalQuery: query,
    keywords: [],
    genres: [],
    years: {},
    rating: {},
    duration: {},
    moods: [],
    actors: [],
    studios: [],
    status: [],
    sortBy: 'relevance',
    sortOrder: 'desc',
    interpretation: '',
  };

  // Extract genres
  for (const [genre, synonyms] of Object.entries(genreMappings)) {
    for (const synonym of synonyms) {
      if (normalizedQuery.includes(synonym)) {
        if (!result.genres.includes(genre)) {
          result.genres.push(genre);
        }
        break;
      }
    }
  }

  // Extract moods
  for (const [mood, synonyms] of Object.entries(moodMappings)) {
    for (const synonym of synonyms) {
      if (normalizedQuery.includes(synonym)) {
        if (!result.moods.includes(mood)) {
          result.moods.push(mood);
        }
        break;
      }
    }
  }

  // Extract years
  for (const { pattern, type } of yearPatterns) {
    const matches = normalizedQuery.matchAll(pattern);
    for (const match of matches) {
      const year = parseInt(match[1]);
      if (year >= 1900 && year <= 2030) {
        if (type === 'exact') {
          // Check if it's a decade (e.g., "90s", "2000s")
          if (normalizedQuery.includes(`${match[1]}s`) || normalizedQuery.includes(`${match[1]}'s`)) {
            result.years.min = year;
            result.years.max = year + 9;
          } else {
            result.years.exact = year;
          }
        } else if (type === 'min') {
          result.years.min = year;
        } else if (type === 'max') {
          result.years.max = year;
        } else if (type === 'range' && match[2]) {
          result.years.min = year;
          result.years.max = parseInt(match[2]);
        }
      }
    }
  }

  // Extract rating requirements
  for (const { pattern, type } of ratingPatterns) {
    const matches = normalizedQuery.matchAll(pattern);
    for (const match of matches) {
      if (type === 'high') {
        result.rating.min = 80;
      } else if (type === 'good') {
        result.rating.min = 70;
      } else if (match[1]) {
        let rating = parseFloat(match[1]);
        // Convert from /10 scale if needed
        if (rating <= 10) rating *= 10;
        if (type === 'min') {
          result.rating.min = rating;
        }
      }
    }
  }

  // Extract duration preferences
  for (const { pattern, type, unit } of durationPatterns) {
    const matches = normalizedQuery.matchAll(pattern);
    for (const match of matches) {
      if (type === 'short') {
        result.duration.max = 100;
      } else if (type === 'long') {
        result.duration.min = 150;
      } else if (match[1]) {
        let minutes = parseInt(match[1]);
        if (unit === 'hours') minutes *= 60;
        if (type === 'min') {
          result.duration.min = minutes;
        } else if (type === 'max') {
          result.duration.max = minutes;
        }
      }
    }
  }

  // Extract status
  for (const { pattern, status } of statusPatterns) {
    if (pattern.test(normalizedQuery)) {
      if (!result.status.includes(status)) {
        result.status.push(status);
      }
    }
  }

  // Extract sort preferences
  for (const { pattern, sortBy, order } of sortPatterns) {
    if (pattern.test(normalizedQuery)) {
      result.sortBy = sortBy;
      result.sortOrder = order;
      break;
    }
  }

  // Extract actors
  for (const actor of knownActors) {
    if (normalizedQuery.includes(actor)) {
      result.actors.push(actor);
    }
  }

  // Extract studios
  for (const studio of knownStudios) {
    if (normalizedQuery.includes(studio)) {
      result.studios.push(studio);
    }
  }

  // Extract remaining keywords (words that aren't stop words)
  const stopWords = new Set([
    'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
    'may', 'might', 'must', 'shall', 'can', 'need', 'to', 'of', 'in', 'for',
    'on', 'with', 'at', 'by', 'from', 'as', 'into', 'through', 'during', 'before',
    'after', 'above', 'below', 'between', 'under', 'again', 'further', 'then', 'once',
    'here', 'there', 'when', 'where', 'why', 'how', 'all', 'each', 'few', 'more',
    'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same',
    'so', 'than', 'too', 'very', 'just', 'and', 'but', 'if', 'or', 'because',
    'until', 'while', 'although', 'movie', 'movies', 'film', 'films', 'show', 'shows',
    'me', 'find', 'search', 'looking', 'want', 'need', 'give', 'get', 'watch',
    'see', 'something', 'anything', 'like', 'similar', 'good', 'best', 'great'
  ]);

  const words = normalizedQuery.split(/\s+/);
  for (const word of words) {
    const cleanWord = word.replace(/[^a-z0-9]/g, '');
    if (cleanWord.length > 2 && !stopWords.has(cleanWord)) {
      // Check if it's not already captured in genres, moods, etc.
      const alreadyCaptured =
        result.genres.some(g => g.toLowerCase().includes(cleanWord)) ||
        result.moods.some(m => m.includes(cleanWord)) ||
        result.actors.some(a => a.includes(cleanWord)) ||
        result.studios.some(s => s.includes(cleanWord));

      if (!alreadyCaptured) {
        result.keywords.push(cleanWord);
      }
    }
  }

  // Generate interpretation
  result.interpretation = generateInterpretation(result);

  return result;
}

function generateInterpretation(parsed: ParsedQuery): string {
  const parts: string[] = [];

  if (parsed.genres.length > 0) {
    parts.push(`${parsed.genres.join(', ')} movies`);
  }

  if (parsed.years.exact) {
    parts.push(`from ${parsed.years.exact}`);
  } else if (parsed.years.min && parsed.years.max) {
    parts.push(`from ${parsed.years.min}-${parsed.years.max}`);
  } else if (parsed.years.min) {
    parts.push(`after ${parsed.years.min}`);
  } else if (parsed.years.max) {
    parts.push(`before ${parsed.years.max}`);
  }

  if (parsed.rating.min) {
    parts.push(`rated ${(parsed.rating.min / 10).toFixed(1)}+ out of 10`);
  }

  if (parsed.moods.length > 0) {
    parts.push(`(${parsed.moods.join(', ')} tone)`);
  }

  if (parsed.actors.length > 0) {
    parts.push(`starring ${parsed.actors.map(a => a.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')).join(', ')}`);
  }

  if (parsed.studios.length > 0) {
    parts.push(`from ${parsed.studios.join(', ')}`);
  }

  if (parsed.status.length > 0) {
    const statusLabels: Record<string, string> = {
      'now-playing': 'in theaters now',
      'coming-soon': 'coming soon',
      'released': 'already released'
    };
    parts.push(parsed.status.map(s => statusLabels[s]).join(' or '));
  }

  if (parsed.duration.max) {
    parts.push(`under ${parsed.duration.max} minutes`);
  } else if (parsed.duration.min) {
    parts.push(`over ${parsed.duration.min} minutes`);
  }

  if (parsed.sortBy !== 'relevance') {
    const sortLabels: Record<string, string> = {
      'rating': 'sorted by rating',
      'year': 'sorted by year',
      'title': 'sorted alphabetically'
    };
    parts.push(sortLabels[parsed.sortBy]);
  }

  if (parts.length === 0 && parsed.keywords.length > 0) {
    return `Searching for "${parsed.keywords.join(' ')}"`;
  }

  return parts.length > 0 ? `Looking for ${parts.join(', ')}` : 'Searching all movies';
}

// Parse duration string to minutes
function parseDuration(duration: string): number {
  const match = duration.match(/(\d+)h\s*(\d+)?/);
  if (match) {
    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    return hours * 60 + minutes;
  }
  return 0;
}

// Search and filter movies
export function searchMovies(query: string): { results: Movie[]; parsed: ParsedQuery } {
  const parsed = parseNaturalLanguageQuery(query);

  const results = allMovies.filter(movie => {
    // Genre filter
    if (parsed.genres.length > 0) {
      const hasMatchingGenre = parsed.genres.some(genre =>
        movie.genres.some(g => g.toLowerCase().includes(genre.toLowerCase()))
      );
      if (!hasMatchingGenre) return false;
    }

    // Year filter
    if (parsed.years.exact && movie.year !== parsed.years.exact) return false;
    if (parsed.years.min && movie.year < parsed.years.min) return false;
    if (parsed.years.max && movie.year > parsed.years.max) return false;

    // Rating filter
    if (parsed.rating.min && movie.userScore < parsed.rating.min) return false;

    // Duration filter
    const movieMinutes = parseDuration(movie.duration);
    if (parsed.duration.max && movieMinutes > parsed.duration.max) return false;
    if (parsed.duration.min && movieMinutes < parsed.duration.min) return false;

    // Status filter
    if (parsed.status.length > 0 && movie.status) {
      if (!parsed.status.includes(movie.status)) return false;
    }

    // Actor filter
    if (parsed.actors.length > 0) {
      const hasActor = parsed.actors.some(actor =>
        movie.cast?.some(c => c.name.toLowerCase().includes(actor))
      );
      if (!hasActor) return false;
    }

    // Studio filter
    if (parsed.studios.length > 0) {
      const hasStudio = parsed.studios.some(studio =>
        movie.studio?.toLowerCase().includes(studio)
      );
      if (!hasStudio) return false;
    }

    // Keyword search (title, synopsis)
    if (parsed.keywords.length > 0) {
      const searchText = `${movie.title} ${movie.synopsis} ${movie.tagline || ''}`.toLowerCase();
      const hasKeyword = parsed.keywords.some(kw => searchText.includes(kw));
      if (!hasKeyword) return false;
    }

    return true;
  });

  // Sort results
  results.sort((a, b) => {
    switch (parsed.sortBy) {
      case 'rating':
        return parsed.sortOrder === 'desc' ? b.userScore - a.userScore : a.userScore - b.userScore;
      case 'year':
        return parsed.sortOrder === 'desc' ? b.year - a.year : a.year - b.year;
      case 'title':
        return parsed.sortOrder === 'asc' ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title);
      default:
        // Relevance: prioritize by keyword match strength
        return b.userScore - a.userScore; // Default to rating for now
    }
  });

  return { results, parsed };
}

// Get search suggestions based on partial input
export function getSearchSuggestions(query: string): string[] {
  const normalized = query.toLowerCase().trim();
  const suggestions: string[] = [];

  // Suggest genres
  for (const [genre, synonyms] of Object.entries(genreMappings)) {
    if (genre.toLowerCase().startsWith(normalized) ||
        synonyms.some(s => s.startsWith(normalized))) {
      suggestions.push(`${genre} movies`);
    }
  }

  // Suggest movie titles
  for (const movie of allMovies) {
    if (movie.title.toLowerCase().includes(normalized)) {
      suggestions.push(movie.title);
    }
  }

  // Suggest actors
  for (const actor of knownActors) {
    if (actor.includes(normalized)) {
      suggestions.push(`Movies with ${actor.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')}`);
    }
  }

  // Add smart suggestions
  if (normalized.length > 0) {
    suggestions.push(`Best ${normalized} movies`);
    suggestions.push(`New ${normalized} movies`);
    suggestions.push(`${normalized} movies in theaters`);
  }

  return [...new Set(suggestions)].slice(0, 8);
}
