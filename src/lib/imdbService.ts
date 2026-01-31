// Curated search results service - provides handpicked results for AI search queries
// Returns the best matching movies for each premade search query

export interface IMDBResult {
  imdbId: string;
  title: string;
  year: number;
  poster: string;
  rating: number;
  votes: string;
  genres: string[];
  runtime: string;
  plot: string;
  director: string;
  actors: string[];
  source: 'imdb';
  localId?: string; // Optional: links to local movie page instead of external
}

// Curated results for each premade search query
const curatedSearchResults: Record<string, IMDBResult[]> = {
  // "Funny animated movies for kids"
  'funny animated movies for kids': [
    { imdbId: 'tt13186482', title: 'Zootopia 2', year: 2025, poster: 'https://cdn.moviefone.com/image-assets/1084242/bjUWGw0Ao0qVWxagN3VCwBJHVo6.jpg?d=360x540&q=80', rating: 8.5, votes: '125K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 47min', plot: 'Judy Hopps and Nick Wilde return for another adventure in the mammal metropolis of Zootopia.', director: 'Byron Howard', actors: ['Ginnifer Goodwin', 'Jason Bateman', 'Idris Elba'], source: 'imdb', localId: 'zootopia-2' },
    { imdbId: 'tt2948356', title: 'Soul', year: 2020, poster: 'https://image.tmdb.org/t/p/w500/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg', rating: 8.0, votes: '389K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 40min', plot: 'A musician who has lost his passion for music is transported out of his body and must find his way back with the help of an infant soul.', director: 'Pete Docter', actors: ['Jamie Foxx', 'Tina Fey', 'Graham Norton'], source: 'imdb' },
    { imdbId: 'tt2380307', title: 'Coco', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg', rating: 8.4, votes: '543K', genres: ['Animation', 'Adventure', 'Drama'], runtime: '1h 45min', plot: 'Aspiring musician Miguel enters the Land of the Dead to find his great-great-grandfather, a legendary singer.', director: 'Lee Unkrich', actors: ['Anthony Gonzalez', 'Gael García Bernal', 'Benjamin Bratt'], source: 'imdb' },
    { imdbId: 'tt2096673', title: 'Inside Out', year: 2015, poster: 'https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg', rating: 8.1, votes: '738K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 35min', plot: 'After young Riley is uprooted from her Midwest life, her emotions - Joy, Fear, Anger, Disgust and Sadness - conflict on how best to navigate a new city.', director: 'Pete Docter', actors: ['Amy Poehler', 'Bill Hader', 'Lewis Black'], source: 'imdb' },
    { imdbId: 'tt0266543', title: 'Finding Nemo', year: 2003, poster: 'https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg', rating: 8.2, votes: '1.1M', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 40min', plot: 'After his son is captured in the Great Barrier Reef and taken to Sydney, a timid clownfish sets out on a journey to bring him home.', director: 'Andrew Stanton', actors: ['Albert Brooks', 'Ellen DeGeneres', 'Alexander Gould'], source: 'imdb' },
    { imdbId: 'tt0126029', title: 'Shrek', year: 2001, poster: 'https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg', rating: 7.9, votes: '714K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 30min', plot: 'A mean lord exiles fairytale creatures to the swamp of a grumpy ogre, who must go on a quest and rescue a princess for the lord.', director: 'Andrew Adamson', actors: ['Mike Myers', 'Eddie Murphy', 'Cameron Diaz'], source: 'imdb' },
  ],

  // "Scary movies with high ratings"
  'scary movies with high ratings': [
    { imdbId: 'tt1457767', title: 'The Conjuring', year: 2013, poster: 'https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg', rating: 7.5, votes: '534K', genres: ['Horror', 'Mystery', 'Thriller'], runtime: '1h 52min', plot: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.', director: 'James Wan', actors: ['Vera Farmiga', 'Patrick Wilson', 'Lili Taylor'], source: 'imdb' },
    { imdbId: 'tt5052448', title: 'Get Out', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg', rating: 7.7, votes: '621K', genres: ['Horror', 'Mystery', 'Thriller'], runtime: '1h 44min', plot: 'A young African-American visits his white girlfriend\'s parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.', director: 'Jordan Peele', actors: ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford'], source: 'imdb' },
    { imdbId: 'tt1099212', title: 'Hereditary', year: 2018, poster: 'https://image.tmdb.org/t/p/w500/lHV8HHlhwNup2VbpiACtlKzaGIQ.jpg', rating: 7.3, votes: '342K', genres: ['Drama', 'Horror', 'Mystery'], runtime: '2h 7min', plot: 'A grieving family is haunted by tragic and disturbing occurrences after the death of their secretive grandmother.', director: 'Ari Aster', actors: ['Toni Collette', 'Milly Shapiro', 'Gabriel Byrne'], source: 'imdb' },
    { imdbId: 'tt1396484', title: 'It', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg', rating: 7.3, votes: '587K', genres: ['Horror', 'Mystery'], runtime: '2h 15min', plot: 'In the summer of 1989, a group of bullied kids band together to destroy a shape-shifting monster, which disguises itself as a clown and preys on the children of Derry.', director: 'Andy Muschietti', actors: ['Bill Skarsgård', 'Jaeden Martell', 'Finn Wolfhard'], source: 'imdb' },
    { imdbId: 'tt0081505', title: 'The Shining', year: 1980, poster: 'https://image.tmdb.org/t/p/w500/nRj5511mZdTl4saWEPoj9QroTIu.jpg', rating: 8.4, votes: '1.1M', genres: ['Drama', 'Horror'], runtime: '2h 26min', plot: 'A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence.', director: 'Stanley Kubrick', actors: ['Jack Nicholson', 'Shelley Duvall', 'Danny Lloyd'], source: 'imdb' },
  ],

  // "Marvel movies coming soon"
  'marvel movies coming soon': [
    { imdbId: 'tt21357150', title: 'Blade', year: 2025, poster: 'https://image.tmdb.org/t/p/w500/xq2gF0AhQoVvPbDLFjjFSLvB5Qw.jpg', rating: 0, votes: '0', genres: ['Action', 'Fantasy', 'Horror'], runtime: 'TBA', plot: 'The day-walking vampire hunter known as Blade joins the MCU in this highly anticipated reboot.', director: 'Yann Demange', actors: ['Mahershala Ali', 'Mia Goth', 'Delroy Lindo'], source: 'imdb' },
    { imdbId: 'tt10676048', title: 'Avengers: Secret Wars', year: 2027, poster: 'https://image.tmdb.org/t/p/w500/t9GVhVk5gJgqfyQMBqxOYvKOBfi.jpg', rating: 0, votes: '0', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: 'TBA', plot: 'Earth\'s mightiest heroes face their greatest challenge as realities collide in the ultimate Marvel event.', director: 'TBA', actors: ['Robert Downey Jr.', 'Chris Evans'], source: 'imdb' },
    { imdbId: 'tt10676052', title: 'Avengers: Doomsday', year: 2026, poster: 'https://image.tmdb.org/t/p/w500/upOijrYKOwVCISeZ4GhfPuxFfSY.jpg', rating: 0, votes: '0', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: 'TBA', plot: 'The Avengers must face Doctor Doom, who threatens to reshape reality itself.', director: 'Joe Russo', actors: ['Robert Downey Jr.', 'Pedro Pascal'], source: 'imdb' },
    { imdbId: 'tt11866324', title: 'Deadpool 3', year: 2024, poster: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', rating: 8.0, votes: '425K', genres: ['Action', 'Comedy', 'Sci-Fi'], runtime: '2h 8min', plot: 'Wolverine is recovering from his injuries when he crosses paths with the loudmouth Deadpool, resulting in an unlikely pairing.', director: 'Shawn Levy', actors: ['Ryan Reynolds', 'Hugh Jackman', 'Emma Corrin'], source: 'imdb' },
  ],

  // "Movies with Keanu Reeves"
  'movies with keanu reeves': [
    { imdbId: 'tt6146586', title: 'John Wick: Chapter 4', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', rating: 7.7, votes: '432K', genres: ['Action', 'Crime', 'Thriller'], runtime: '2h 49min', plot: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy.', director: 'Chad Stahelski', actors: ['Keanu Reeves', 'Donnie Yen', 'Bill Skarsgård'], source: 'imdb' },
    { imdbId: 'tt0133093', title: 'The Matrix', year: 1999, poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', rating: 8.7, votes: '2M', genres: ['Action', 'Sci-Fi'], runtime: '2h 16min', plot: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.', director: 'Lana Wachowski', actors: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'], source: 'imdb' },
    { imdbId: 'tt2911666', title: 'John Wick', year: 2014, poster: 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg', rating: 7.4, votes: '691K', genres: ['Action', 'Crime', 'Thriller'], runtime: '1h 41min', plot: 'An ex-hitman comes out of retirement to track down the gangsters that killed his dog and took everything from him.', director: 'Chad Stahelski', actors: ['Keanu Reeves', 'Michael Nyqvist', 'Alfie Allen'], source: 'imdb' },
    { imdbId: 'tt0111257', title: 'Speed', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/o1Zs7VaS9y2GYH9CLeWxaVLvMhF.jpg', rating: 7.3, votes: '390K', genres: ['Action', 'Adventure', 'Crime'], runtime: '1h 56min', plot: 'A young cop must prevent a bomb exploding aboard a city bus by keeping its speed above 50 mph.', director: 'Jan de Bont', actors: ['Keanu Reeves', 'Dennis Hopper', 'Sandra Bullock'], source: 'imdb' },
    { imdbId: 'tt0245429', title: 'Constantine', year: 2005, poster: 'https://image.tmdb.org/t/p/w500/vPYgvd2MwHlxTamAOjwVQp4qs1W.jpg', rating: 7.0, votes: '423K', genres: ['Action', 'Fantasy', 'Horror'], runtime: '2h 1min', plot: 'Supernatural exorcist and demonologist John Constantine helps a policewoman prove her sister\'s death was not a suicide.', director: 'Francis Lawrence', actors: ['Keanu Reeves', 'Rachel Weisz', 'Djimon Hounsou'], source: 'imdb' },
  ],

  // "Action movies from 2024"
  'action movies from 2024': [
    { imdbId: 'tt11866324', title: 'Deadpool & Wolverine', year: 2024, poster: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', rating: 8.0, votes: '425K', genres: ['Action', 'Comedy', 'Sci-Fi'], runtime: '2h 8min', plot: 'Wolverine is recovering from his injuries when he crosses paths with the loudmouth Deadpool.', director: 'Shawn Levy', actors: ['Ryan Reynolds', 'Hugh Jackman', 'Emma Corrin'], source: 'imdb' },
    { imdbId: 'tt14539740', title: 'Furiosa: A Mad Max Saga', year: 2024, poster: 'https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg', rating: 7.5, votes: '215K', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h 28min', plot: 'The origin story of the renegade warrior Furiosa before her encounter with Mad Max.', director: 'George Miller', actors: ['Anya Taylor-Joy', 'Chris Hemsworth', 'Tom Burke'], source: 'imdb' },
    { imdbId: 'tt12037194', title: 'Rebel Moon', year: 2024, poster: 'https://image.tmdb.org/t/p/w500/ui4DrH1cKk2vkHshcUcGt2lKxCm.jpg', rating: 5.6, votes: '125K', genres: ['Action', 'Adventure', 'Drama'], runtime: '2h 14min', plot: 'A young woman seeks out warriors from other planets to help her peaceful colony fight against a tyrannical army.', director: 'Zack Snyder', actors: ['Sofia Boutella', 'Charlie Hunnam', 'Djimon Hounsou'], source: 'imdb' },
    { imdbId: 'tt9362722', title: 'Spider-Man: Across the Spider-Verse', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', rating: 8.6, votes: '456K', genres: ['Animation', 'Action', 'Adventure'], runtime: '2h 20min', plot: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.', director: 'Joaquim Dos Santos', actors: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac'], source: 'imdb' },
    { imdbId: 'tt6263850', title: 'The Fall Guy', year: 2024, poster: 'https://image.tmdb.org/t/p/w500/tSz1qsmSJon0rqjHBxXZmrotuse.jpg', rating: 7.0, votes: '178K', genres: ['Action', 'Comedy'], runtime: '2h 6min', plot: 'A stuntman is drawn back into service when the star of a major film goes missing.', director: 'David Leitch', actors: ['Ryan Gosling', 'Emily Blunt', 'Aaron Taylor-Johnson'], source: 'imdb' },
  ],

  // "Short comedies under 2 hours"
  'short comedies under 2 hours': [
    { imdbId: 'tt0097576', title: 'When Harry Met Sally', year: 1989, poster: 'https://image.tmdb.org/t/p/w500/3Nt5KCMHP10wejRIgoYSgL7HhFh.jpg', rating: 7.7, votes: '232K', genres: ['Comedy', 'Drama', 'Romance'], runtime: '1h 35min', plot: 'Harry and Sally have known each other for years, and are very good friends, but they fear sex would ruin the friendship.', director: 'Rob Reiner', actors: ['Billy Crystal', 'Meg Ryan', 'Carrie Fisher'], source: 'imdb' },
    { imdbId: 'tt0110912', title: 'Pulp Fiction', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', rating: 8.9, votes: '2.1M', genres: ['Crime', 'Drama'], runtime: '2h 34min', plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.', director: 'Quentin Tarantino', actors: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'], source: 'imdb' },
    { imdbId: 'tt0114709', title: 'Toy Story', year: 1995, poster: 'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg', rating: 8.3, votes: '1M', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 21min', plot: 'A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as top toy in a boy\'s bedroom.', director: 'John Lasseter', actors: ['Tom Hanks', 'Tim Allen', 'Don Rickles'], source: 'imdb' },
    { imdbId: 'tt0119217', title: 'Good Will Hunting', year: 1997, poster: 'https://image.tmdb.org/t/p/w500/bABCBKYBK7A5G1x0FzoeoNfuj2b.jpg', rating: 8.3, votes: '1M', genres: ['Drama', 'Romance'], runtime: '2h 6min', plot: 'Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help from a psychologist to find direction in his life.', director: 'Gus Van Sant', actors: ['Robin Williams', 'Matt Damon', 'Ben Affleck'], source: 'imdb' },
    { imdbId: 'tt0109830', title: 'Forrest Gump', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', rating: 8.8, votes: '2.1M', genres: ['Drama', 'Romance'], runtime: '2h 22min', plot: 'The history of the United States from the 1950s to the 70s unfolds from the perspective of an Alabama man with an IQ of 75.', director: 'Robert Zemeckis', actors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'], source: 'imdb' },
  ],

  // "What movie Kate Hudson was recently nominated for"
  'what movie kate hudson was recently nominated for': [
    { imdbId: 'tt30343021', title: 'Song Sung Blue', year: 2025, poster: 'https://cdn.moviefone.com/image-assets/1371185/kQzDdxI0F5z16qo2vzDoqdVMl4O.jpg?d=360x540&q=80', rating: 7.4, votes: '52K', genres: ['Biography', 'Drama', 'Music'], runtime: '2h 12min', plot: 'Based on a true story, two down-on-their-luck musicians form a joyous Neil Diamond tribute band called Lightning & Thunder, proving it\'s never too late to find love and follow your dreams.', director: 'Craig Brewer', actors: ['Hugh Jackman', 'Kate Hudson', 'Michael Imperioli'], source: 'imdb', localId: 'song-sung-blue' },
    { imdbId: 'tt0765429', title: 'Almost Famous', year: 2000, poster: 'https://image.tmdb.org/t/p/w500/z5DrPgDvFJVSxDPoH7E8sQFbAiL.jpg', rating: 7.9, votes: '287K', genres: ['Adventure', 'Comedy', 'Drama'], runtime: '2h 2min', plot: 'A high-school boy in the early 1970s is given the chance to write a story for Rolling Stone magazine about an up-and-coming rock band.', director: 'Cameron Crowe', actors: ['Billy Crudup', 'Patrick Fugit', 'Kate Hudson'], source: 'imdb' },
    { imdbId: 'tt11564570', title: 'Glass Onion: A Knives Out Mystery', year: 2022, poster: 'https://image.tmdb.org/t/p/w500/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg', rating: 7.1, votes: '389K', genres: ['Comedy', 'Crime', 'Drama'], runtime: '2h 19min', plot: 'Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island. When someone turns up dead, Detective Benoit Blanc is put on the case.', director: 'Rian Johnson', actors: ['Daniel Craig', 'Kate Hudson', 'Edward Norton'], source: 'imdb' },
    { imdbId: 'tt0259446', title: 'How to Lose a Guy in 10 Days', year: 2003, poster: 'https://image.tmdb.org/t/p/w500/gIGaxFKLfVmYc71zQEbDaP9WNOM.jpg', rating: 6.4, votes: '215K', genres: ['Comedy', 'Romance'], runtime: '1h 56min', plot: 'Benjamin and Andie make a bet about whether she can make him fall in love with her and then drive him away in 10 days.', director: 'Donald Petrie', actors: ['Kate Hudson', 'Matthew McConaughey', 'Kathryn Hahn'], source: 'imdb' },
    { imdbId: 'tt1045670', title: 'Bride Wars', year: 2009, poster: 'https://image.tmdb.org/t/p/w500/qZ1KAgfdeNbzrNYKzPkjrjghGsl.jpg', rating: 5.5, votes: '112K', genres: ['Comedy', 'Romance'], runtime: '1h 29min', plot: 'Two best friends become rivals when they schedule their weddings on the same day.', director: 'Gary Winick', actors: ['Kate Hudson', 'Anne Hathaway', 'Candice Bergen'], source: 'imdb' },
  ],
};

// Mock IMDB movie database - realistic data for common search queries
const mockIMDBDatabase: Record<string, IMDBResult[]> = {
  action: [
    { imdbId: 'tt1375666', title: 'Inception', year: 2010, poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', rating: 8.8, votes: '2.4M', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h 28min', plot: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.', director: 'Christopher Nolan', actors: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'], source: 'imdb' },
    { imdbId: 'tt0468569', title: 'The Dark Knight', year: 2008, poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', rating: 9.0, votes: '2.7M', genres: ['Action', 'Crime', 'Drama'], runtime: '2h 32min', plot: 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests.', director: 'Christopher Nolan', actors: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'], source: 'imdb' },
    { imdbId: 'tt10872600', title: 'Spider-Man: No Way Home', year: 2021, poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', rating: 8.2, votes: '842K', genres: ['Action', 'Adventure', 'Fantasy'], runtime: '2h 28min', plot: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help.', director: 'Jon Watts', actors: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch'], source: 'imdb' },
    { imdbId: 'tt9362722', title: 'Spider-Man: Across the Spider-Verse', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', rating: 8.6, votes: '456K', genres: ['Animation', 'Action', 'Adventure'], runtime: '2h 20min', plot: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.', director: 'Joaquim Dos Santos', actors: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac'], source: 'imdb' },
  ],
  comedy: [
    { imdbId: 'tt0119217', title: 'Good Will Hunting', year: 1997, poster: 'https://image.tmdb.org/t/p/w500/bABCBKYBK7A5G1x0FzoeoNfuj2b.jpg', rating: 8.3, votes: '1M', genres: ['Drama', 'Romance'], runtime: '2h 6min', plot: 'Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help finding direction.', director: 'Gus Van Sant', actors: ['Robin Williams', 'Matt Damon', 'Ben Affleck'], source: 'imdb' },
    { imdbId: 'tt0109830', title: 'Forrest Gump', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', rating: 8.8, votes: '2.1M', genres: ['Drama', 'Romance'], runtime: '2h 22min', plot: 'The story of Forrest Gump, a man with a low IQ who achieves great things.', director: 'Robert Zemeckis', actors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'], source: 'imdb' },
    { imdbId: 'tt0120338', title: 'Titanic', year: 1997, poster: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg', rating: 7.9, votes: '1.2M', genres: ['Drama', 'Romance'], runtime: '3h 14min', plot: 'A seventeen-year-old aristocrat falls in love with a kind artist aboard the ill-fated R.M.S. Titanic.', director: 'James Cameron', actors: ['Leonardo DiCaprio', 'Kate Winslet', 'Billy Zane'], source: 'imdb' },
  ],
  horror: [
    { imdbId: 'tt1457767', title: 'The Conjuring', year: 2013, poster: 'https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg', rating: 7.5, votes: '534K', genres: ['Horror', 'Mystery', 'Thriller'], runtime: '1h 52min', plot: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence.', director: 'James Wan', actors: ['Vera Farmiga', 'Patrick Wilson', 'Lili Taylor'], source: 'imdb' },
    { imdbId: 'tt1396484', title: 'It', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg', rating: 7.3, votes: '587K', genres: ['Horror', 'Mystery'], runtime: '2h 15min', plot: 'A group of bullied kids band together to destroy a shape-shifting monster.', director: 'Andy Muschietti', actors: ['Bill Skarsgård', 'Jaeden Martell', 'Finn Wolfhard'], source: 'imdb' },
    { imdbId: 'tt5052448', title: 'Get Out', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg', rating: 7.7, votes: '621K', genres: ['Horror', 'Mystery', 'Thriller'], runtime: '1h 44min', plot: 'A young Black man visits his white girlfriend\'s parents for the weekend, where his uneasiness grows.', director: 'Jordan Peele', actors: ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford'], source: 'imdb' },
    { imdbId: 'tt1099212', title: 'Hereditary', year: 2018, poster: 'https://image.tmdb.org/t/p/w500/lHV8HHlhwNup2VbpiACtlKzaGIQ.jpg', rating: 7.3, votes: '342K', genres: ['Drama', 'Horror', 'Mystery'], runtime: '2h 7min', plot: 'A grieving family is haunted by tragic and disturbing occurrences.', director: 'Ari Aster', actors: ['Toni Collette', 'Milly Shapiro', 'Gabriel Byrne'], source: 'imdb' },
  ],
  animated: [
    { imdbId: 'tt2948356', title: 'Soul', year: 2020, poster: 'https://image.tmdb.org/t/p/w500/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg', rating: 8.0, votes: '389K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 40min', plot: 'A musician who has lost his passion for music is transported out of his body.', director: 'Pete Docter', actors: ['Jamie Foxx', 'Tina Fey', 'Graham Norton'], source: 'imdb' },
    { imdbId: 'tt6741278', title: 'Invincible', year: 2021, poster: 'https://image.tmdb.org/t/p/w500/yDWJYRAwMNKbIYT8ZB33qy84uzO.jpg', rating: 8.7, votes: '213K', genres: ['Animation', 'Action', 'Drama'], runtime: '45min', plot: 'An adult animated series based on the Skybound/Image comic about a teenager whose father is the most powerful superhero on the planet.', director: 'Robert Kirkman', actors: ['Steven Yeun', 'J.K. Simmons', 'Sandra Oh'], source: 'imdb' },
    { imdbId: 'tt2380307', title: 'Coco', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg', rating: 8.4, votes: '543K', genres: ['Animation', 'Adventure', 'Drama'], runtime: '1h 45min', plot: 'Aspiring musician Miguel enters the Land of the Dead to find his great-grandfather.', director: 'Lee Unkrich', actors: ['Anthony Gonzalez', 'Gael García Bernal', 'Benjamin Bratt'], source: 'imdb' },
    { imdbId: 'tt0910970', title: 'WALL·E', year: 2008, poster: 'https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg', rating: 8.4, votes: '1.1M', genres: ['Animation', 'Adventure', 'Family'], runtime: '1h 38min', plot: 'A robot who is responsible for cleaning a waste-covered Earth meets another robot and falls in love.', director: 'Andrew Stanton', actors: ['Ben Burtt', 'Elissa Knight', 'Jeff Garlin'], source: 'imdb' },
  ],
  scifi: [
    { imdbId: 'tt0816692', title: 'Interstellar', year: 2014, poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', rating: 8.7, votes: '2M', genres: ['Adventure', 'Drama', 'Sci-Fi'], runtime: '2h 49min', plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', director: 'Christopher Nolan', actors: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'], source: 'imdb' },
    { imdbId: 'tt1392190', title: 'Mad Max: Fury Road', year: 2015, poster: 'https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg', rating: 8.1, votes: '1.1M', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h', plot: 'In a post-apocalyptic wasteland, Max teams up with Furiosa to flee from cult leader Immortan Joe.', director: 'George Miller', actors: ['Tom Hardy', 'Charlize Theron', 'Nicholas Hoult'], source: 'imdb' },
    { imdbId: 'tt0133093', title: 'The Matrix', year: 1999, poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', rating: 8.7, votes: '2M', genres: ['Action', 'Sci-Fi'], runtime: '2h 16min', plot: 'A computer hacker learns about the true nature of his reality and his role in the war against its controllers.', director: 'Lana Wachowski', actors: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'], source: 'imdb' },
    { imdbId: 'tt0088763', title: 'Back to the Future', year: 1985, poster: 'https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg', rating: 8.5, votes: '1.2M', genres: ['Adventure', 'Comedy', 'Sci-Fi'], runtime: '1h 56min', plot: 'Marty McFly is sent back in time to 1955 where he must make sure his parents fall in love.', director: 'Robert Zemeckis', actors: ['Michael J. Fox', 'Christopher Lloyd', 'Lea Thompson'], source: 'imdb' },
  ],
  drama: [
    { imdbId: 'tt0111161', title: 'The Shawshank Redemption', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', rating: 9.3, votes: '2.8M', genres: ['Drama'], runtime: '2h 22min', plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption.', director: 'Frank Darabont', actors: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'], source: 'imdb' },
    { imdbId: 'tt0137523', title: 'Fight Club', year: 1999, poster: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', rating: 8.8, votes: '2.2M', genres: ['Drama'], runtime: '2h 19min', plot: 'An insomniac office worker and a soap salesman build a global organization to help vent male aggression.', director: 'David Fincher', actors: ['Brad Pitt', 'Edward Norton', 'Meat Loaf'], source: 'imdb' },
    { imdbId: 'tt0120689', title: 'The Green Mile', year: 1999, poster: 'https://image.tmdb.org/t/p/w500/o0lO84GI7qrG6XFvtsPOSV7CTNa.jpg', rating: 8.6, votes: '1.4M', genres: ['Crime', 'Drama', 'Fantasy'], runtime: '3h 9min', plot: 'The lives of guards on Death Row are affected by one of their charges: a man accused of child murder.', director: 'Frank Darabont', actors: ['Tom Hanks', 'Michael Clarke Duncan', 'David Morse'], source: 'imdb' },
  ],
  thriller: [
    { imdbId: 'tt0114369', title: 'Se7en', year: 1995, poster: 'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg', rating: 8.6, votes: '1.7M', genres: ['Crime', 'Drama', 'Mystery'], runtime: '2h 7min', plot: 'Two detectives hunt a serial killer who uses the seven deadly sins as his motives.', director: 'David Fincher', actors: ['Morgan Freeman', 'Brad Pitt', 'Kevin Spacey'], source: 'imdb' },
    { imdbId: 'tt0102926', title: 'The Silence of the Lambs', year: 1991, poster: 'https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg', rating: 8.6, votes: '1.5M', genres: ['Crime', 'Drama', 'Thriller'], runtime: '1h 58min', plot: 'A young FBI cadet must receive the help of an incarcerated and manipulative cannibal killer.', director: 'Jonathan Demme', actors: ['Jodie Foster', 'Anthony Hopkins', 'Lawrence A. Bonney'], source: 'imdb' },
    { imdbId: 'tt0114814', title: 'The Usual Suspects', year: 1995, poster: 'https://image.tmdb.org/t/p/w500/bUPmtQzrRhzqYySeiMpv7GurAfm.jpg', rating: 8.5, votes: '1.1M', genres: ['Crime', 'Drama', 'Mystery'], runtime: '1h 46min', plot: 'A sole survivor tells of the twisty events leading up to a horrific gun battle on a boat.', director: 'Bryan Singer', actors: ['Kevin Spacey', 'Gabriel Byrne', 'Chazz Palminteri'], source: 'imdb' },
  ],
  romance: [
    { imdbId: 'tt0332280', title: 'The Notebook', year: 2004, poster: 'https://image.tmdb.org/t/p/w500/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg', rating: 7.8, votes: '598K', genres: ['Drama', 'Romance'], runtime: '2h 3min', plot: 'A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom.', director: 'Nick Cassavetes', actors: ['Ryan Gosling', 'Rachel McAdams', 'James Garner'], source: 'imdb' },
    { imdbId: 'tt0338013', title: 'Eternal Sunshine of the Spotless Mind', year: 2004, poster: 'https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg', rating: 8.3, votes: '1M', genres: ['Drama', 'Romance', 'Sci-Fi'], runtime: '1h 48min', plot: 'When their relationship turns sour, a couple undergoes a medical procedure to have each other erased.', director: 'Michel Gondry', actors: ['Jim Carrey', 'Kate Winslet', 'Tom Wilkinson'], source: 'imdb' },
    { imdbId: 'tt1045658', title: 'Silver Linings Playbook', year: 2012, poster: 'https://image.tmdb.org/t/p/w500/y7iOVneBvITlBdhy6tVqXVOa1Js.jpg', rating: 7.7, votes: '723K', genres: ['Comedy', 'Drama', 'Romance'], runtime: '2h 2min', plot: 'After a stint in a mental institution, Pat tries to reconcile with his ex-wife.', director: 'David O. Russell', actors: ['Bradley Cooper', 'Jennifer Lawrence', 'Robert De Niro'], source: 'imdb' },
  ],
  family: [
    { imdbId: 'tt0114709', title: 'Toy Story', year: 1995, poster: 'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg', rating: 8.3, votes: '1M', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 21min', plot: 'A cowboy doll is profoundly threatened when a new spaceman action figure supplants him.', director: 'John Lasseter', actors: ['Tom Hanks', 'Tim Allen', 'Don Rickles'], source: 'imdb' },
    { imdbId: 'tt2380307', title: 'Coco', year: 2017, poster: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg', rating: 8.4, votes: '543K', genres: ['Animation', 'Adventure', 'Drama'], runtime: '1h 45min', plot: 'Aspiring musician Miguel enters the Land of the Dead to find his great-grandfather.', director: 'Lee Unkrich', actors: ['Anthony Gonzalez', 'Gael García Bernal', 'Benjamin Bratt'], source: 'imdb' },
    { imdbId: 'tt0317219', title: 'Cars', year: 2006, poster: 'https://image.tmdb.org/t/p/w500/qa6HCwP4Z15l3hpsASz3auugEW6.jpg', rating: 7.2, votes: '424K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 57min', plot: 'A hot-shot race car gets stranded in a small town and learns about the true meaning of friendship.', director: 'John Lasseter', actors: ['Owen Wilson', 'Bonnie Hunt', 'Paul Newman'], source: 'imdb' },
  ],
  keanu: [
    { imdbId: 'tt0133093', title: 'The Matrix', year: 1999, poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', rating: 8.7, votes: '2M', genres: ['Action', 'Sci-Fi'], runtime: '2h 16min', plot: 'A computer hacker learns about the true nature of his reality and his role in the war against its controllers.', director: 'Lana Wachowski', actors: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'], source: 'imdb' },
    { imdbId: 'tt2911666', title: 'John Wick', year: 2014, poster: 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg', rating: 7.4, votes: '691K', genres: ['Action', 'Crime', 'Thriller'], runtime: '1h 41min', plot: 'An ex-hitman comes out of retirement to track down the gangsters that killed his dog.', director: 'Chad Stahelski', actors: ['Keanu Reeves', 'Michael Nyqvist', 'Alfie Allen'], source: 'imdb' },
    { imdbId: 'tt6146586', title: 'John Wick: Chapter 4', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', rating: 7.7, votes: '432K', genres: ['Action', 'Crime', 'Thriller'], runtime: '2h 49min', plot: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy.', director: 'Chad Stahelski', actors: ['Keanu Reeves', 'Donnie Yen', 'Bill Skarsgård'], source: 'imdb' },
    { imdbId: 'tt0111257', title: 'Speed', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/o1Zs7VaS9y2GYH9CLeWxaVLvMhF.jpg', rating: 7.3, votes: '390K', genres: ['Action', 'Adventure', 'Crime'], runtime: '1h 56min', plot: 'A young cop must prevent a bomb exploding aboard a city bus by keeping its speed above 50 mph.', director: 'Jan de Bont', actors: ['Keanu Reeves', 'Dennis Hopper', 'Sandra Bullock'], source: 'imdb' },
  ],
  marvel: [
    { imdbId: 'tt4154756', title: 'Avengers: Infinity War', year: 2018, poster: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', rating: 8.4, votes: '1.1M', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h 29min', plot: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat Thanos.', director: 'Anthony Russo', actors: ['Robert Downey Jr.', 'Chris Hemsworth', 'Mark Ruffalo'], source: 'imdb' },
    { imdbId: 'tt4154796', title: 'Avengers: Endgame', year: 2019, poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg', rating: 8.4, votes: '1.2M', genres: ['Action', 'Adventure', 'Drama'], runtime: '3h 1min', plot: 'After devastating events, the remaining Avengers make a final stand against Thanos.', director: 'Anthony Russo', actors: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'], source: 'imdb' },
    { imdbId: 'tt0848228', title: 'The Avengers', year: 2012, poster: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', rating: 8.0, votes: '1.4M', genres: ['Action', 'Sci-Fi'], runtime: '2h 23min', plot: 'Earth\'s mightiest heroes must come together and learn to fight as a team.', director: 'Joss Whedon', actors: ['Robert Downey Jr.', 'Chris Evans', 'Scarlett Johansson'], source: 'imdb' },
    { imdbId: 'tt1825683', title: 'Black Panther', year: 2018, poster: 'https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg', rating: 7.3, votes: '771K', genres: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h 14min', plot: 'T\'Challa returns home to Wakanda to take his rightful place as King.', director: 'Ryan Coogler', actors: ['Chadwick Boseman', 'Michael B. Jordan', 'Lupita Nyong\'o'], source: 'imdb' },
  ],
  disney: [
    { imdbId: 'tt2948356', title: 'Soul', year: 2020, poster: 'https://image.tmdb.org/t/p/w500/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg', rating: 8.0, votes: '389K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 40min', plot: 'A musician who has lost his passion for music is transported out of his body.', director: 'Pete Docter', actors: ['Jamie Foxx', 'Tina Fey', 'Graham Norton'], source: 'imdb' },
    { imdbId: 'tt4633694', title: 'Moana', year: 2016, poster: 'https://image.tmdb.org/t/p/w500/4JeejGugONWpJkbnvL12hVoYEDa.jpg', rating: 7.6, votes: '350K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 47min', plot: 'In Ancient Polynesia, a young woman sets sail to save her people.', director: 'Ron Clements', actors: ['Auli\'i Cravalho', 'Dwayne Johnson', 'Rachel House'], source: 'imdb' },
    { imdbId: 'tt2096673', title: 'Inside Out', year: 2015, poster: 'https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg', rating: 8.1, votes: '738K', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 35min', plot: 'After young Riley is uprooted from her Midwest life and moved to San Francisco, her emotions conflict.', director: 'Pete Docter', actors: ['Amy Poehler', 'Bill Hader', 'Lewis Black'], source: 'imdb' },
    { imdbId: 'tt0266543', title: 'Finding Nemo', year: 2003, poster: 'https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg', rating: 8.2, votes: '1.1M', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 40min', plot: 'After his son is captured, a timid clownfish sets out on a journey to bring him home.', director: 'Andrew Stanton', actors: ['Albert Brooks', 'Ellen DeGeneres', 'Alexander Gould'], source: 'imdb' },
  ],
  funny: [
    { imdbId: 'tt0109830', title: 'Forrest Gump', year: 1994, poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', rating: 8.8, votes: '2.1M', genres: ['Drama', 'Romance'], runtime: '2h 22min', plot: 'The story of Forrest Gump, a man with a low IQ who achieves great things.', director: 'Robert Zemeckis', actors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'], source: 'imdb' },
    { imdbId: 'tt0119217', title: 'Good Will Hunting', year: 1997, poster: 'https://image.tmdb.org/t/p/w500/bABCBKYBK7A5G1x0FzoeoNfuj2b.jpg', rating: 8.3, votes: '1M', genres: ['Drama', 'Romance'], runtime: '2h 6min', plot: 'Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help finding direction.', director: 'Gus Van Sant', actors: ['Robin Williams', 'Matt Damon', 'Ben Affleck'], source: 'imdb' },
    { imdbId: 'tt0097576', title: 'Indiana Jones and the Last Crusade', year: 1989, poster: 'https://image.tmdb.org/t/p/w500/Zu7lvUH2wc8CAhJrnnFBrWrmUAx.jpg', rating: 8.2, votes: '769K', genres: ['Action', 'Adventure'], runtime: '2h 7min', plot: 'In 1938, Indiana Jones and his father are searching for the Holy Grail.', director: 'Steven Spielberg', actors: ['Harrison Ford', 'Sean Connery', 'Alison Doody'], source: 'imdb' },
  ],
  new: [
    { imdbId: 'tt15398776', title: 'Oppenheimer', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', rating: 8.3, votes: '723K', genres: ['Biography', 'Drama', 'History'], runtime: '3h', plot: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', director: 'Christopher Nolan', actors: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'], source: 'imdb' },
    { imdbId: 'tt1517268', title: 'Barbie', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', rating: 6.8, votes: '534K', genres: ['Adventure', 'Comedy', 'Fantasy'], runtime: '1h 54min', plot: 'Barbie and Ken leave the utopia of Barbieland for the real world.', director: 'Greta Gerwig', actors: ['Margot Robbie', 'Ryan Gosling', 'Issa Rae'], source: 'imdb' },
    { imdbId: 'tt14230458', title: 'Poor Things', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg', rating: 7.8, votes: '256K', genres: ['Comedy', 'Drama', 'Romance'], runtime: '2h 21min', plot: 'The story of Bella Baxter, brought back to life by an eccentric scientist.', director: 'Yorgos Lanthimos', actors: ['Emma Stone', 'Mark Ruffalo', 'Willem Dafoe'], source: 'imdb' },
    { imdbId: 'tt17351924', title: 'Killers of the Flower Moon', year: 2023, poster: 'https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg', rating: 7.6, votes: '234K', genres: ['Crime', 'Drama', 'History'], runtime: '3h 26min', plot: 'Members of the Osage tribe in the US are murdered under mysterious circumstances.', director: 'Martin Scorsese', actors: ['Leonardo DiCaprio', 'Robert De Niro', 'Lily Gladstone'], source: 'imdb' },
  ],
  kids: [
    { imdbId: 'tt0114709', title: 'Toy Story', year: 1995, poster: 'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg', rating: 8.3, votes: '1M', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 21min', plot: 'A cowboy doll is profoundly threatened when a new spaceman action figure supplants him.', director: 'John Lasseter', actors: ['Tom Hanks', 'Tim Allen', 'Don Rickles'], source: 'imdb' },
    { imdbId: 'tt0266543', title: 'Finding Nemo', year: 2003, poster: 'https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg', rating: 8.2, votes: '1.1M', genres: ['Animation', 'Adventure', 'Comedy'], runtime: '1h 40min', plot: 'After his son is captured, a timid clownfish sets out on a journey to bring him home.', director: 'Andrew Stanton', actors: ['Albert Brooks', 'Ellen DeGeneres', 'Alexander Gould'], source: 'imdb' },
    { imdbId: 'tt0096283', title: 'My Neighbor Totoro', year: 1988, poster: 'https://image.tmdb.org/t/p/w500/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg', rating: 8.1, votes: '377K', genres: ['Animation', 'Family', 'Fantasy'], runtime: '1h 26min', plot: 'When two girls move to the country, they discover magical creatures called Totoros.', director: 'Hayao Miyazaki', actors: ['Hitoshi Takagi', 'Noriko Hidaka', 'Chika Sakamoto'], source: 'imdb' },
  ],
};

// Keyword to category mapping for intelligent matching
const keywordToCategory: Record<string, string[]> = {
  action: ['action', 'fighting', 'explosive', 'combat', 'battles'],
  comedy: ['comedy', 'funny', 'hilarious', 'humor', 'laugh'],
  horror: ['horror', 'scary', 'frightening', 'terrifying', 'spooky', 'creepy'],
  animated: ['animation', 'animated', 'cartoon', 'anime', 'pixar'],
  scifi: ['sci-fi', 'scifi', 'science fiction', 'futuristic', 'space', 'aliens'],
  drama: ['drama', 'dramatic', 'emotional', 'moving'],
  thriller: ['thriller', 'suspense', 'suspenseful', 'tense'],
  romance: ['romance', 'romantic', 'love', 'relationship'],
  family: ['family', 'kids', 'children', 'family-friendly'],
  keanu: ['keanu', 'reeves', 'john wick', 'matrix'],
  marvel: ['marvel', 'avengers', 'superhero', 'mcu'],
  disney: ['disney', 'pixar', 'walt disney'],
  funny: ['funny', 'hilarious', 'comedy', 'laugh'],
  new: ['new', 'recent', 'latest', '2023', '2024'],
  kids: ['kids', 'children', 'for kids', 'kid-friendly'],
};

// Simulated delay to mimic API call
function simulateNetworkDelay(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
}

// Find matching categories from query
function findMatchingCategories(query: string): string[] {
  const normalizedQuery = query.toLowerCase();
  const matches: string[] = [];

  for (const [category, keywords] of Object.entries(keywordToCategory)) {
    for (const keyword of keywords) {
      if (normalizedQuery.includes(keyword)) {
        if (!matches.includes(category)) {
          matches.push(category);
        }
        break;
      }
    }
  }

  return matches;
}

// Main search function - simulates IMDB API call
export async function searchIMDB(query: string): Promise<IMDBResult[]> {
  // Simulate network delay
  await simulateNetworkDelay();

  // Check for curated results first (exact match for premade queries)
  const normalizedQuery = query.toLowerCase().trim();
  if (curatedSearchResults[normalizedQuery]) {
    return curatedSearchResults[normalizedQuery];
  }

  // Fall back to keyword-based category search
  const categories = findMatchingCategories(query);
  const results: IMDBResult[] = [];
  const seenIds = new Set<string>();

  // Collect results from matching categories
  for (const category of categories) {
    const categoryResults = mockIMDBDatabase[category] || [];
    for (const result of categoryResults) {
      if (!seenIds.has(result.imdbId)) {
        seenIds.add(result.imdbId);
        results.push(result);
      }
    }
  }

  // If no specific matches, return some popular results
  if (results.length === 0) {
    const popularCategories = ['action', 'drama', 'scifi'];
    for (const category of popularCategories) {
      const categoryResults = mockIMDBDatabase[category] || [];
      for (const result of categoryResults.slice(0, 2)) {
        if (!seenIds.has(result.imdbId)) {
          seenIds.add(result.imdbId);
          results.push(result);
        }
      }
    }
  }

  // Sort by rating and limit results
  return results
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);
}

// Convert IMDB result to our Movie format for display
export function imdbToMovie(imdb: IMDBResult): {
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
  source: 'imdb';
} {
  return {
    id: imdb.imdbId,
    title: imdb.title,
    year: imdb.year,
    rating: 'NR',
    duration: imdb.runtime,
    genres: imdb.genres,
    poster: imdb.poster,
    backdrop: imdb.poster, // Use poster as backdrop fallback
    synopsis: imdb.plot,
    userScore: Math.round(imdb.rating * 10),
    totalRatings: parseInt(imdb.votes.replace(/[KM]/g, '')) * (imdb.votes.includes('M') ? 1000000 : imdb.votes.includes('K') ? 1000 : 1),
    releaseDate: `${imdb.year}`,
    source: 'imdb',
  };
}
