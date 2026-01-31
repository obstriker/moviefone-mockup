export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: string;
  duration: string;
  genres: string[];
  poster: string;
  backdrop: string;
  synopsis: string;
  userScore: number;
  totalRatings: number;
  releaseDate: string;
  tagline?: string;
  cast?: { name: string; role: string; image?: string; }[];
  crew?: { name: string; role: string; }[];
  studio?: string;
  trailerUrl?: string;
  status?: 'now-playing' | 'coming-soon' | 'released';
}

export const featuredMovie: Movie = {
  id: 'zootopia-2',
  title: 'Zootopia 2',
  year: 2025,
  rating: 'PG',
  duration: '1h 47min',
  genres: ['Adventure', 'Animation', 'Comedy', 'Mystery', 'Family'],
  poster: 'https://cdn.moviefone.com/image-assets/1084242/bjUWGw0Ao0qVWxagN3VCwBJHVo6.jpg?d=360x540&q=80',
  backdrop: 'https://image.tmdb.org/t/p/original/7nfpkR9XsQ1lBNCXSSHxGV7Dkxe.jpg',
  synopsis: 'The film follows rookie officers Judy Hopps and Nick Wilde as they find themselves on the twisting trail of a great mystery when Gary De\'Snake arrives and turns the animal metropolis upside down. To solve the case, the pair must go undercover to unexpected new parts of town, where their growing partnership is tested like never before.',
  userScore: 76,
  totalRatings: 1143,
  releaseDate: 'November 26, 2025',
  tagline: 'Hopps & Wilde are BACK',
  status: 'coming-soon',
  trailerUrl: 'https://cdn.jwplayer.com/videos/54XFkJBT-xLrVu4Ua.mp4',
  cast: [
    { name: 'Ginnifer Goodwin', role: 'Judy Hopps', image: 'https://image.tmdb.org/t/p/w185/xOCA2WN5MRfXmJmlzEbFEhIbfIQ.jpg' },
    { name: 'Jason Bateman', role: 'Nick Wilde', image: 'https://image.tmdb.org/t/p/w185/8e6mt0vGjPo6eW52gqRuXy5YnfN.jpg' },
    { name: 'Ke Huy Quan', role: 'Gary De\'Snake', image: 'https://image.tmdb.org/t/p/w185/iestHyn7PLuVowj5Jaa1SGPboQ4.jpg' },
    { name: 'Fortune Feimster', role: 'Voice Actor', image: 'https://image.tmdb.org/t/p/w185/2ABsENKb5mlTlstIgPEUvjzFTU3.jpg' },
    { name: 'Andy Samberg', role: 'Voice Actor', image: 'https://image.tmdb.org/t/p/w185/eMCJL32dhjBIidqLD3nuvGu8Aym.jpg' },
  ],
  crew: [
    { name: 'Jared Bush', role: 'Director, Writer' },
    { name: 'Byron Howard', role: 'Director' },
  ],
  studio: 'Walt Disney Animation Studios',
};

export const nowPlayingMovies: Movie[] = [
  {
    id: 'nosferatu',
    title: 'Nosferatu',
    year: 2024,
    rating: 'R',
    duration: '2h 12min',
    genres: ['Horror', 'Fantasy', 'Gothic'],
    poster: 'https://image.tmdb.org/t/p/w500/jwocXtlKegGelu9FMIGsrILz8dz.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/18TSJF1WLA4CkymvVUcKDBwUJ9F.jpg',
    synopsis: 'A gothic tale of obsession between a haunted young woman and the terrifying vampire infatuated with her, causing untold horror in its wake.',
    userScore: 84,
    totalRatings: 2567,
    releaseDate: 'December 25, 2024',
    status: 'now-playing',
    trailerUrl: 'https://cdn.jwplayer.com/videos/GqgYWgXf-xLrVu4Ua.mp4',
    cast: [
      { name: 'Bill Skarsgård', role: 'Count Orlok', image: 'https://image.tmdb.org/t/p/w185/yGML6E9OtHQ5PFSvxoIj901tvsL.jpg' },
      { name: 'Lily-Rose Depp', role: 'Ellen Hutter', image: 'https://image.tmdb.org/t/p/w185/fulxfCO2UjDTVX3lhy4mup4wXqM.jpg' },
      { name: 'Nicholas Hoult', role: 'Thomas Hutter', image: 'https://image.tmdb.org/t/p/w185/nXm7XCaZm5qcEJq0cAQMVj315jv.jpg' },
      { name: 'Willem Dafoe', role: 'Prof. Albin Eberhart Von Franz', image: 'https://image.tmdb.org/t/p/w185/ui8e4sgZAwMPi3hzEO53jyBJF9B.jpg' },
      { name: 'Emma Corrin', role: 'Anna Harding', image: 'https://image.tmdb.org/t/p/w185/wqGOVOsHzZaHeHymIS40elGCnY0.jpg' },
    ],
    crew: [
      { name: 'Robert Eggers', role: 'Director, Writer' },
    ],
    studio: 'Focus Features',
  },
  {
    id: 'sonic-3',
    title: 'Sonic the Hedgehog 3',
    year: 2024,
    rating: 'PG',
    duration: '1h 50min',
    genres: ['Action', 'Adventure', 'Comedy', 'Family'],
    poster: 'https://cdn.moviefone.com/admin-uploads/posters/sonic2-movie-poster_1638995220.jpg?d=360x540&q=80',
    backdrop: 'https://image.tmdb.org/t/p/original/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg',
    synopsis: 'Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before.',
    userScore: 88,
    totalRatings: 4231,
    releaseDate: 'December 20, 2024',
    status: 'now-playing',
    trailerUrl: 'https://cdn.jwplayer.com/videos/9iYkdRX1-xLrVu4Ua.mp4',
    cast: [
      { name: 'Ben Schwartz', role: 'Sonic (voice)', image: 'https://image.tmdb.org/t/p/w185/lJVYjPj0P6uvVxNrTy4xO2645D0.jpg' },
      { name: 'Jim Carrey', role: 'Dr. Robotnik / Gerald Robotnik', image: 'https://image.tmdb.org/t/p/w185/u0AqTz6Y7GHPCHINS01P7gPvDSb.jpg' },
      { name: 'Keanu Reeves', role: 'Shadow (voice)', image: 'https://image.tmdb.org/t/p/w185/8RZLOyYGsoRe9p44q3xin9QkMHv.jpg' },
      { name: 'Colleen O\'Shaughnessey', role: 'Tails (voice)', image: 'https://image.tmdb.org/t/p/w185/z1IjHjjPthbjxQd2vUYpwMDn3HO.jpg' },
      { name: 'Idris Elba', role: 'Knuckles (voice)', image: 'https://image.tmdb.org/t/p/w185/be1bVF7qGX91a6c5WeRPs5pKXln.jpg' },
    ],
    crew: [
      { name: 'Jeff Fowler', role: 'Director' },
    ],
    studio: 'Paramount Pictures',
  },
  {
    id: 'mufasa',
    title: 'Mufasa: The Lion King',
    year: 2024,
    rating: 'PG',
    duration: '1h 58min',
    genres: ['Adventure', 'Drama', 'Family', 'Animation'],
    poster: 'https://image.tmdb.org/t/p/w500/lurEK87kukdhPMMsxt6RzDvB8Vf.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/vHKpLZkQBU7vnxzuLZkpOGHfhrZ.jpg',
    synopsis: 'Exploring the unlikely rise of the beloved king of the Pride Lands, following the orphan Mufasa and his journey to becoming one of the greatest lions.',
    userScore: 79,
    totalRatings: 3445,
    releaseDate: 'December 20, 2024',
    status: 'now-playing',
    cast: [
      { name: 'Aaron Pierre', role: 'Mufasa (voice)', image: 'https://image.tmdb.org/t/p/w185/z2cMMZyWzv5ztT6pFdAAjB3u7CQ.jpg' },
      { name: 'Kelvin Harrison Jr.', role: 'Taka (voice)', image: 'https://image.tmdb.org/t/p/w185/uRViX11fZQGmO9p91ZH7QVh2l5y.jpg' },
      { name: 'Tiffany Boone', role: 'Sarabi (voice)', image: 'https://image.tmdb.org/t/p/w185/9LwqRFdSzxVtnutDUg98YLq0bSz.jpg' },
      { name: 'Mads Mikkelsen', role: 'Kiros (voice)', image: 'https://image.tmdb.org/t/p/w185/AsX4bdvZ8UCayWTmAf9lAqOA8V7.jpg' },
      { name: 'Blue Ivy Carter', role: 'Kiara (voice)', image: 'https://image.tmdb.org/t/p/w185/mnaFedkdW9TFCkky7fiiT5dfXye.jpg' },
    ],
    crew: [
      { name: 'Barry Jenkins', role: 'Director' },
    ],
    studio: 'Walt Disney Pictures',
  },
  {
    id: 'wicked',
    title: 'Wicked',
    year: 2024,
    rating: 'PG',
    duration: '2h 40min',
    genres: ['Fantasy', 'Musical', 'Romance'],
    poster: 'https://image.tmdb.org/t/p/w500/c5Tqxeo1UpBvnAc3csUm7j3hlQl.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/uKb22E0nlzr914bA9KyA5CVCOlV.jpg',
    synopsis: 'The untold story of the witches of Oz, exploring the complex friendship between Elphaba and Glinda, and how they became the Wicked Witch and Good Witch.',
    userScore: 92,
    totalRatings: 5678,
    releaseDate: 'November 22, 2024',
    status: 'now-playing',
    trailerUrl: 'https://cdn.jwplayer.com/videos/vHJSGIue-xLrVu4Ua.mp4',
    cast: [
      { name: 'Cynthia Erivo', role: 'Elphaba', image: 'https://image.tmdb.org/t/p/w185/gIAXqZwZCBqkh2ppfAV4xcnMxki.jpg' },
      { name: 'Ariana Grande', role: 'Glinda', image: 'https://image.tmdb.org/t/p/w185/r32wWnx7CKW9SgRKaQ4qAgja5QK.jpg' },
      { name: 'Jonathan Bailey', role: 'Fiyero', image: 'https://image.tmdb.org/t/p/w185/kMtZtavkXIXYA0CnhaWqbNo6uFV.jpg' },
      { name: 'Michelle Yeoh', role: 'Madame Morrible', image: 'https://image.tmdb.org/t/p/w185/nrbHNzSMydpWK9um5VqWIFJihB5.jpg' },
      { name: 'Jeff Goldblum', role: 'The Wizard', image: 'https://image.tmdb.org/t/p/w185/kcyEPgYtBP5Pm6LLeLGfXKjYovL.jpg' },
    ],
    crew: [
      { name: 'Jon M. Chu', role: 'Director' },
    ],
    studio: 'Universal Pictures',
  },
  {
    id: 'song-sung-blue',
    title: 'Song Sung Blue',
    year: 2025,
    rating: 'PG-13',
    duration: '2h 12min',
    genres: ['Biography', 'Drama', 'Music', 'Romance'],
    poster: 'https://cdn.moviefone.com/image-assets/1371185/kQzDdxI0F5z16qo2vzDoqdVMl4O.jpg?d=360x540&q=80',
    backdrop: 'https://cdn.jwplayer.com/v2/media/Ks1zRdLq/poster.jpg',
    synopsis: 'Based on a true story, two down-on-their-luck musicians in Milwaukee form a joyous Neil Diamond tribute band called Lightning & Thunder, proving it\'s never too late to find love and follow your dreams. Kate Hudson delivers a Golden Globe and Academy Award-nominated performance as Claire Sardina.',
    userScore: 74,
    totalRatings: 52000,
    releaseDate: 'December 25, 2025',
    tagline: 'Some dreams are worth singing for.',
    status: 'now-playing',
    trailerUrl: 'https://cdn.jwplayer.com/videos/Ks1zRdLq-xLrVu4Ua.mp4',
    cast: [
      { name: 'Hugh Jackman', role: 'Mike Sardina / "Lightning"', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/4Xujtewxqt6aU0Y81tsS9gkjizk.jpg' },
      { name: 'Kate Hudson', role: 'Claire Sardina / "Thunder"', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/s79lH1QzEg2fkXULKBxRmU9aNr8.jpg' },
      { name: 'Michael Imperioli', role: 'Mark Shurilla', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/jfoEHR6BRMg8emtujXdM3G4JHIm.jpg' },
      { name: 'Fisher Stevens', role: 'Bernie', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/wWC6wbLV56RJGtyytMmmGvi054t.jpg' },
      { name: 'Jim Belushi', role: 'Tony', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/7XhuV2ovoy01xxsegxzUGHjgUqw.jpg' },
      { name: 'Ella Anderson', role: 'Rachel Cartwright', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/hmyZS475t1RxljUgG67q5FBL2wU.jpg' },
      { name: 'Mustafa Shakir', role: 'Sex Machine', image: 'https://media.themoviedb.org/t/p/w300_and_h450_face/eeBtCxmlmHguKbeUr2Usx2Jdnj9.jpg' },
    ],
    crew: [
      { name: 'Craig Brewer', role: 'Director, Writer' },
      { name: 'Greg Kohs', role: 'Based on documentary by' },
    ],
    studio: 'Focus Features',
  },
];

export const comingSoonMovies: Movie[] = [
  featuredMovie,
  {
    id: 'captain-america',
    title: 'Captain America: Brave New World',
    year: 2025,
    rating: 'PG-13',
    duration: '2h 15min',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    poster: 'https://image.tmdb.org/t/p/w500/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/gsQJOfeW45KLiQeEwZMsdRELfHj.jpg',
    synopsis: 'Sam Wilson officially takes on the mantle of Captain America and must navigate a dangerous new world order while confronting threats both new and familiar.',
    userScore: 0,
    totalRatings: 0,
    releaseDate: 'February 14, 2025',
    status: 'coming-soon',
    cast: [
      { name: 'Anthony Mackie', role: 'Sam Wilson / Captain America', image: 'https://image.tmdb.org/t/p/w185/kfTwOYr3iUucmYz8kPjhYy07G2Z.jpg' },
      { name: 'Harrison Ford', role: 'Thaddeus "Thunderbolt" Ross', image: 'https://image.tmdb.org/t/p/w185/zVnHagUvXkR2StdOtquEwsiwSVt.jpg' },
      { name: 'Danny Ramirez', role: 'Joaquin Torres', image: 'https://image.tmdb.org/t/p/w185/1CMMfxwMYOme8AOrl4kZS12nJpM.jpg' },
      { name: 'Tim Blake Nelson', role: 'Samuel Sterns / The Leader', image: 'https://image.tmdb.org/t/p/w185/rWuTGiAMaaHIJ30eRkQS23LbRSW.jpg' },
      { name: 'Liv Tyler', role: 'Betty Ross', image: 'https://image.tmdb.org/t/p/w185/eQnuADVICaY40nl2ZseYvfkGQCc.jpg' },
    ],
    crew: [
      { name: 'Julius Onah', role: 'Director' },
    ],
    studio: 'Marvel Studios',
  },
  {
    id: 'thunderbolts',
    title: 'Thunderbolts',
    year: 2025,
    rating: 'PG-13',
    duration: '2h 10min',
    genres: ['Action', 'Adventure', 'Superhero'],
    poster: 'https://image.tmdb.org/t/p/w500/bP0hxLRDPZOvGvpCWxCrcMGuDAL.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/ocoTgGkPfmZqolwVKxDvertFpb1.jpg',
    synopsis: 'A group of supervillains are recruited by the government to go on dangerous black ops missions in exchange for clemency.',
    userScore: 0,
    totalRatings: 0,
    releaseDate: 'May 2, 2025',
    status: 'coming-soon',
    cast: [
      { name: 'Florence Pugh', role: 'Yelena Belova', image: 'https://image.tmdb.org/t/p/w185/1Uvfh7xL4U2evkhs0M3C7BbBYFf.jpg' },
      { name: 'Sebastian Stan', role: 'Bucky Barnes', image: 'https://image.tmdb.org/t/p/w185/v20RLWst39klatsqUgSrwHxhwee.jpg' },
      { name: 'David Harbour', role: 'Red Guardian', image: 'https://image.tmdb.org/t/p/w185/qMFtMWlYVtFVyBoBhX5IoA5sN5a.jpg' },
      { name: 'Wyatt Russell', role: 'John Walker / U.S. Agent', image: 'https://image.tmdb.org/t/p/w185/zIldBzXdBWskPZB7x35G2hYEVDo.jpg' },
      { name: 'Hannah John-Kamen', role: 'Ava Starr / Ghost', image: 'https://image.tmdb.org/t/p/w185/V8P9EVelewGVXbuyEylqrzF6iG.jpg' },
    ],
    crew: [
      { name: 'Jake Schreier', role: 'Director' },
    ],
    studio: 'Marvel Studios',
  },
  {
    id: 'snow-white',
    title: 'Snow White',
    year: 2025,
    rating: 'PG',
    duration: '2h 5min',
    genres: ['Fantasy', 'Musical', 'Adventure'],
    poster: 'https://image.tmdb.org/t/p/w500/oLxWocqheC8SjVkzwC6RhLsySjd.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/xvk5AhfhgQcTuaCQyq3XqAnhEma.jpg',
    synopsis: 'A live-action adaptation of the beloved fairy tale about a beautiful princess, a jealous queen, and seven dwarfs who help protect her.',
    userScore: 0,
    totalRatings: 0,
    releaseDate: 'March 21, 2025',
    status: 'coming-soon',
    cast: [
      { name: 'Rachel Zegler', role: 'Snow White', image: 'https://image.tmdb.org/t/p/w185/1HpUUQgDygOBVdxLRt9BEYJyivd.jpg' },
      { name: 'Gal Gadot', role: 'Evil Queen', image: 'https://image.tmdb.org/t/p/w185/g55dgcZQkLMolkKqgP7OD2yfGXu.jpg' },
      { name: 'Andrew Burnap', role: 'Jonathan', image: 'https://image.tmdb.org/t/p/w185/SEFcP5hIIsmOE8G3SZxa2v8pyO.jpg' },
      { name: 'Ansu Kabia', role: 'Huntsman', image: 'https://image.tmdb.org/t/p/w185/A4wVqhHiWpnzQzA4adUCd7tmwvR.jpg' },
    ],
    crew: [
      { name: 'Marc Webb', role: 'Director' },
    ],
    studio: 'Walt Disney Pictures',
  },
  {
    id: 'fantastic-four',
    title: 'The Fantastic Four: First Steps',
    year: 2025,
    rating: 'PG-13',
    duration: '2h 20min',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    poster: 'https://image.tmdb.org/t/p/w500/4bLIBNKrF4aYBgPdl00P3F3sDNd.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg',
    synopsis: 'Marvel\'s First Family embarks on their first adventure, discovering their powers and facing cosmic threats that will test their bond as a family.',
    userScore: 0,
    totalRatings: 0,
    releaseDate: 'July 25, 2025',
    status: 'coming-soon',
    cast: [
      { name: 'Pedro Pascal', role: 'Reed Richards / Mr. Fantastic', image: 'https://image.tmdb.org/t/p/w185/cuhkTL3MezjArl80MnYl6QJQ4PQ.jpg' },
      { name: 'Vanessa Kirby', role: 'Sue Storm / Invisible Woman', image: 'https://image.tmdb.org/t/p/w185/5fbvIkZ02RdcXfZHUUk4cQ9kILK.jpg' },
      { name: 'Joseph Quinn', role: 'Johnny Storm / Human Torch', image: 'https://image.tmdb.org/t/p/w185/zshhuioZaH8S5ZKdMcojzWi1ntl.jpg' },
      { name: 'Ebon Moss-Bachrach', role: 'Ben Grimm / The Thing', image: 'https://image.tmdb.org/t/p/w185/xD8GVNayMpiTZxLfahy2DseYcQq.jpg' },
      { name: 'Ralph Ineson', role: 'Galactus', image: 'https://image.tmdb.org/t/p/w185/sn3ONJw2pJxMHiCqPwvkaiWr5mc.jpg' },
    ],
    crew: [
      { name: 'Matt Shakman', role: 'Director' },
    ],
    studio: 'Marvel Studios',
  },
];

export const trendingMovies: Movie[] = [
  nowPlayingMovies[3], // Wicked
  nowPlayingMovies[1], // Sonic 3
  {
    id: 'dune-part-two',
    title: 'Dune: Part Two',
    year: 2024,
    rating: 'PG-13',
    duration: '2h 46min',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    synopsis: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family, facing a choice between the love of his life and the fate of the universe.',
    userScore: 86,
    totalRatings: 8234,
    releaseDate: 'March 1, 2024',
    status: 'released',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides' },
      { name: 'Zendaya', role: 'Chani' },
      { name: 'Rebecca Ferguson', role: 'Lady Jessica' },
      { name: 'Austin Butler', role: 'Feyd-Rautha Harkonnen' },
      { name: 'Florence Pugh', role: 'Princess Irulan' },
    ],
    crew: [
      { name: 'Denis Villeneuve', role: 'Director' },
    ],
    studio: 'Warner Bros.',
  },
  nowPlayingMovies[0], // Nosferatu
  comingSoonMovies[1], // Captain America
];
