// This file contains static data for the FLEXIT application.

// Array of movie objects, each representing a movie with its details.
const moviesData = [
    {
        id: 1,
        title: "The Grand Adventure",
        genre: ["Action", "Adventure", "Fantasy"],
        description: "A thrilling journey across uncharted lands, facing ancient mysteries and formidable foes. Join our heroes as they uncover secrets that could change the world forever.",
        thumbnail: "https://image.tmdb.org/t/p/w500/rSPyY1F0y273o1z0t39v6u80LhP.jpg", // Example thumbnail URL
        videoUrl: "#", // Placeholder for video URL
        duration: "2h 15m",
        year: 2023,
        rating: "PG-13"
    },
    {
        id: 2,
        title: "Whispers of the Forest",
        genre: ["Drama", "Mystery", "Thriller"],
        description: "A reclusive author uncovers a dark secret hidden deep within the ancient forest surrounding her isolated cabin, leading to a chilling confrontation with her past.",
        thumbnail: "https://image.tmdb.org/t/p/w500/e1y1Gv25yY76M0790XzXj2K06W.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "1h 58m",
        year: 2022,
        rating: "R"
    },
    {
        id: 3,
        title: "Cosmic Odyssey",
        genre: ["Sci-Fi", "Adventure"],
        description: "Humanity's last hope rests on a daring mission to the furthest reaches of the galaxy, where a team of astronauts seeks a new home amongst the stars.",
        thumbnail: "https://image.tmdb.org/t/p/w500/t0An0Q6l1sU97n8L5s0X6v02Q7.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 30m",
        year: 2024,
        rating: "PG"
    },
    {
        id: 4,
        title: "The Last Code",
        genre: ["Action", "Thriller", "Cyberpunk"],
        description: "In a dystopian future, a lone hacker fights against a tyrannical corporation to expose the truth behind their control over society's digital lives.",
        thumbnail: "https://image.tmdb.org/t/p/w500/aH0f6s3s4s5s6s7s8s9s0s1s2s3s4s5s.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 05m",
        year: 2021,
        rating: "R"
    },
    {
        id: 5,
        title: "Echoes of the Past",
        genre: ["Drama", "Romance"],
        description: "A poignant tale of two souls reunited by fate, forced to confront the choices they made and the love they left behind decades ago.",
        thumbnail: "https://image.tmdb.org/t/p/w500/bC0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "1h 40m",
        year: 2020,
        rating: "PG"
    },
    {
        id: 6,
        title: "Midnight Heist",
        genre: ["Crime", "Thriller"],
        description: "A group of master thieves plans their most audacious heist yet, targeting an impenetrable vault under the cover of a city-wide blackout.",
        thumbnail: "https://image.tmdb.org/t/p/w500/cC0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "1h 50m",
        year: 2023,
        rating: "R"
    },
    {
        id: 7,
        title: "The Forgotten Kingdom",
        genre: ["Fantasy", "Adventure"],
        description: "A young warrior embarks on a quest to rediscover a lost kingdom and reclaim its ancient magic from a rising darkness.",
        thumbnail: "https://image.tmdb.org/t/p/w500/dD0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 20m",
        year: 2022,
        rating: "PG-13"
    },
    {
        id: 8,
        title: "Urban Legends",
        genre: ["Horror", "Mystery"],
        description: "A series of terrifying events unfold in a quiet suburban town, seemingly connected to local urban legends coming to life.",
        thumbnail: "https://image.tmdb.org/t/p/w500/eE0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "1h 35m",
        year: 2021,
        rating: "R"
    },
    {
        id: 9,
        title: "Silicon Dreams",
        genre: ["Sci-Fi", "Drama"],
        description: "In a world dominated by advanced AI, a brilliant scientist questions the nature of consciousness when his latest creation develops unexpected emotions.",
        thumbnail: "https://image.tmdb.org/t/p/w500/fF0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 10m",
        year: 2023,
        rating: "PG-13"
    },
    {
        id: 10,
        title: "The Chef's Secret",
        genre: ["Comedy", "Romance"],
        description: "A struggling chef finds unexpected love and culinary inspiration when he inherits a mysterious cookbook from his eccentric grandmother.",
        thumbnail: "https://image.tmdb.org/t/p/w500/gG0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "1h 45m",
        year: 2022,
        rating: "PG"
    },
    {
        id: 11,
        title: "Crimson Tide",
        genre: ["Action", "Thriller"],
        description: "A gripping submarine thriller where a rogue captain and his executive officer clash over orders that could spark a global war.",
        thumbnail: "https://image.tmdb.org/t/p/w500/pB8BM7pdXLXbZVZf6byH0R5yAWw.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "1h 56m",
        year: 1995,
        rating: "R"
    },
    {
        id: 12,
        title: "The Martian",
        genre: ["Sci-Fi", "Adventure", "Drama"],
        description: "An astronaut is presumed dead after a fierce storm and left behind on Mars, but he is alive and must find a way to signal to Earth that he has survived.",
        thumbnail: "https://image.tmdb.org/t/p/w500/5BHFV6XgL6B8Dkzyh6y5K0C324K.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 24m",
        year: 2015,
        rating: "PG-13"
    },
    {
        id: 13,
        title: "Inception",
        genre: ["Sci-Fi", "Action", "Thriller"],
        description: "A thief who steals information by entering people's dreams is given the inverse task of planting an idea into a target's subconscious.",
        thumbnail: "https://image.tmdb.org/t/p/w500/oYuEqlaYKAHFp72y5WCaB3hN0rC.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 28m",
        year: 2010,
        rating: "PG-13"
    },
    {
        id: 14,
        title: "Spirited Away",
        genre: ["Animation", "Fantasy", "Adventure"],
        description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
        thumbnail: "https://image.tmdb.org/t/p/w500/39WmC0Xp3Wv8g3y2L45Yv93lK1s.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 5m",
        year: 2001,
        rating: "PG"
    },
    {
        id: 15,
        title: "Pulp Fiction",
        genre: ["Crime", "Drama"],
        description: "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        thumbnail: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", // Example thumbnail URL
        videoUrl: "#",
        duration: "2h 34m",
        year: 1994,
        rating: "R"
    }
];

// Array of category names for organizing movies.
const categoriesData = [
    "Action",
    "Sci-Fi",
    "Drama",
    "Adventure",
    "Thriller",
    "Comedy",
    "Fantasy",
    "Mystery",
    "Animation",
    "Crime"
];

// Array of profile objects, each representing a user profile.
const profilesData = [
    {
        id: 101,
        name: "Explorer",
        avatar: "https://i.pravatar.cc/150?img=1" // Example avatar URL
    },
    {
        id: 102,
        name: "Voyager",
        avatar: "https://i.pravatar.cc/150?img=2" // Example avatar URL
    },
    {
        id: 103,
        name: "Dreamer",
        avatar: "https://i.pravatar.cc/150?img=3" // Example avatar URL
    },
    {
        id: 104,
        name: "Guest",
        avatar: "https://i.pravatar.cc/150?img=4" // Example avatar URL
    }
];
