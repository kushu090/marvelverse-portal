import { MarvelMovie } from '../models/movie.model';
// Local film-only seed. year is the release year, not an exact premiere date.
export const MARVEL_MOVIES: MarvelMovie[] = [
  {
    "id": 1,
    "title": "Iron Man",
    "phase": 1,
    "year": 2008,
    "director": "Jon Favreau",
    "characters": [
      "Iron Man",
      "Pepper Potts"
    ],
    "synopsis": "Explore Iron Man, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 1,
    "poster": '/images/movies/iron-man.jpg',
         "trailerUrl": 'https://www.youtube.com/results?search_query=Iron+Man+2008+official+trailer'
  },
  {
    "id": 2,
    "title": "The Incredible Hulk",
    "phase": 1,
    "year": 2008,
    "director": "Louis Leterrier",
    "characters": [
      "Hulk",
      "Betty Ross"
    ],
    "synopsis": "Explore The Incredible Hulk, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 2,
    "poster": '/images/movies/hulk.jpg',
             "trailerUrl": 'https://www.youtube.com/results?search_query=The+Incredible+Hulk+official+trailer'
  },
  {
    "id": 3,
    "title": "Iron Man 2",
    "phase": 1,
    "year": 2010,
    "director": "Jon Favreau",
    "characters": [
      "Iron Man",
      "Black Widow",
      "War Machine"
    ],
    "synopsis": "Explore Iron Man 2, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 3,
     "poster": '/images/movies/ironman2.jpg',
                  "trailerUrl": 'https://www.youtube.com/results?search_query=The+Iron+Man+2+official+trailer'

  },
  {
    "id": 4,
    "title": "Thor",
    "phase": 1,
    "year": 2011,
    "director": "Kenneth Branagh",
    "characters": [
      "Thor",
      "Loki"
    ],
    "synopsis": "Explore Thor, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 4,
    "poster": '/images/movies/thor.jpg'
  },
  {
    "id": 5,
    "title": "Captain America: The First Avenger",
    "phase": 1,
    "year": 2011,
    "director": "Joe Johnston",
    "characters": [
      "Captain America",
      "Bucky Barnes"
    ],
    "synopsis": "Explore Captain America: The First Avenger, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 5,
    "poster": '/images/movies/captionamerica.jpg'
  },
  {
    "id": 6,
    "title": "The Avengers",
    "phase": 1,
    "year": 2012,
    "director": "Joss Whedon",
    "characters": [
      "Iron Man",
      "Thor",
      "Hulk",
      "Captain America"
    ],
    "synopsis": "Explore The Avengers, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 6,
     "poster": '/images/movies/avengers.jpg'
  },
  {
    "id": 7,
    "title": "Iron Man 3",
    "phase": 2,
    "year": 2013,
    "director": "Shane Black",
    "characters": [
      "Iron Man",
      "Pepper Potts"
    ],
    "synopsis": "Explore Iron Man 3, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 7,
    "poster": '/images/movies/ironman3.jpg'
  },
  {
    "id": 8,
    "title": "Thor: The Dark World",
    "phase": 2,
    "year": 2013,
    "director": "Alan Taylor",
    "characters": [
      "Thor",
      "Loki"
    ],
    "synopsis": "Explore Thor: The Dark World, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 8,
     "poster": '/images/movies/thor2.jpg'
  },
  {
    "id": 9,
    "title": "Captain America: The Winter Soldier",
    "phase": 2,
    "year": 2014,
    "director": "Anthony and Joe Russo",
    "characters": [
      "Captain America",
      "Black Widow",
      "Bucky Barnes"
    ],
    "synopsis": "Explore Captain America: The Winter Soldier, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 9,
     "poster": '/images/movies/caption2.jpg'
  },
  {
    "id": 10,
    "title": "Guardians of the Galaxy",
    "phase": 2,
    "year": 2014,
    "director": "James Gunn",
    "characters": [
      "Star-Lord",
      "Gamora",
      "Rocket"
    ],
    "synopsis": "Explore Guardians of the Galaxy, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 10,
      "poster": '/images/movies/guardian.jpg'
  },
  {
    "id": 11,
    "title": "Avengers: Age of Ultron",
    "phase": 2,
    "year": 2015,
    "director": "Joss Whedon",
    "characters": [
      "Iron Man",
      "Vision",
      "Scarlet Witch"
    ],
    "synopsis": "Explore Avengers: Age of Ultron, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 11,
     "poster": '/images/movies/avengers2.jpg'
  },
  {
    "id": 12,
    "title": "Ant-Man",
    "phase": 2,
    "year": 2015,
    "director": "Peyton Reed",
    "characters": [
      "Ant-Man",
      "Hope van Dyne"
    ],
    "synopsis": "Explore Ant-Man, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 12,
     "poster": '/images/movies/antman.jpg'
  },
  {
    "id": 13,
    "title": "Captain America: Civil War",
    "phase": 3,
    "year": 2016,
    "director": "Anthony and Joe Russo",
    "characters": [
      "Captain America",
      "Iron Man",
      "Black Panther"
    ],
    "synopsis": "Explore Captain America: Civil War, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 13,
     "poster": '/images/movies/civil.jpg'
  },
  {
    "id": 14,
    "title": "Doctor Strange",
    "phase": 3,
    "year": 2016,
    "director": "Scott Derrickson",
    "characters": [
      "Doctor Strange",
      "Wong"
    ],
    "synopsis": "Explore Doctor Strange, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 14,
     "poster": '/images/movies/strange.jpg'
  },
  {
    "id": 15,
    "title": "Guardians of the Galaxy Vol. 2",
    "phase": 3,
    "year": 2017,
    "director": "James Gunn",
    "characters": [
      "Star-Lord",
      "Gamora",
      "Rocket"
    ],
    "synopsis": "Explore Guardians of the Galaxy Vol. 2, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 15,
     "poster": '/images/movies/gog2.jpg'
  },
  {
    "id": 16,
    "title": "Spider-Man: Homecoming",
    "phase": 3,
    "year": 2017,
    "director": "Jon Watts",
    "characters": [
      "Spider-Man",
      "Iron Man"
    ],
    "synopsis": "Explore Spider-Man: Homecoming, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 16,
     "poster": '/images/movies/spiderhc.jpg'
  },
  {
    "id": 17,
    "title": "Thor: Ragnarok",
    "phase": 3,
    "year": 2017,
    "director": "Taika Waititi",
    "characters": [
      "Thor",
      "Loki",
      "Hulk"
    ],
    "synopsis": "Explore Thor: Ragnarok, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 17,
    "poster": '/images/movies/ragnarok.jpg'
  },
  {
    "id": 18,
    "title": "Black Panther",
    "phase": 3,
    "year": 2018,
    "director": "Ryan Coogler",
    "characters": [
      "Black Panther",
      "Shuri"
    ],
    "synopsis": "Explore Black Panther, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 18,
     "poster": '/images/movies/bp.jpg'
  },
  {
    "id": 19,
    "title": "Avengers: Infinity War",
    "phase": 3,
    "year": 2018,
    "director": "Anthony and Joe Russo",
    "characters": [
      "Thanos",
      "Iron Man",
      "Thor"
    ],
    "synopsis": "Explore Avengers: Infinity War, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 19,
       "poster": '/images/movies/avengers if.jpg'
  },
  {
    "id": 20,
    "title": "Ant-Man and the Wasp",
    "phase": 3,
    "year": 2018,
    "director": "Peyton Reed",
    "characters": [
      "Ant-Man",
      "Wasp"
    ],
    "synopsis": "Explore Ant-Man and the Wasp, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 20,
      "poster": '/images/movies/antman&wasp.jpg'
  },
  {
    "id": 21,
    "title": "Captain Marvel",
    "phase": 3,
    "year": 2019,
    "director": "Anna Boden and Ryan Fleck",
    "characters": [
      "Captain Marvel",
      "Nick Fury"
    ],
    "synopsis": "Explore Captain Marvel, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 21,
    "poster": '/images/movies/marvel.jpg'
  },
  {
    "id": 22,
    "title": "Avengers: Endgame",
    "phase": 3,
    "year": 2019,
    "director": "Anthony and Joe Russo",
    "characters": [
      "Iron Man",
      "Captain America",
      "Thor"
    ],
    "synopsis": "Explore Avengers: Endgame, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 22,
      "poster": '/images/movies/endgame.jpg'
  },
  {
    "id": 23,
    "title": "Spider-Man: Far From Home",
    "phase": 3,
    "year": 2019,
    "director": "Jon Watts",
    "characters": [
      "Spider-Man",
      "Nick Fury"
    ],
    "synopsis": "Explore Spider-Man: Far From Home, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 23,
      "poster": '/images/movies/spiderman ffh.jpg'
  },
  {
    "id": 24,
    "title": "Black Widow",
    "phase": 4,
    "year": 2021,
    "director": "Cate Shortland",
    "characters": [
      "Black Widow",
      "Yelena Belova"
    ],
    "synopsis": "Explore Black Widow, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 24,
    "poster": '/images/movies/bw.jpg'
  },
  {
    "id": 25,
    "title": "Shang-Chi and the Legend of the Ten Rings",
    "phase": 4,
    "year": 2021,
    "director": "Destin Daniel Cretton",
    "characters": [
      "Shang-Chi",
      "Wong"
    ],
    "synopsis": "Explore Shang-Chi and the Legend of the Ten Rings, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 25,
     "poster": '/images/movies/shangchi.jpg'
  },
  {
    "id": 26,
    "title": "Eternals",
    "phase": 4,
    "year": 2021,
    "director": "Chloé Zhao",
    "characters": [
      "Sersi",
      "Ikaris"
    ],
    "synopsis": "Explore Eternals, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 26,
     "poster": '/images/movies/eternal.jpg'
  },
  {
    "id": 27,
    "title": "Spider-Man: No Way Home",
    "phase": 4,
    "year": 2021,
    "director": "Jon Watts",
    "characters": [
      "Spider-Man",
      "Doctor Strange"
    ],
    "synopsis": "Explore Spider-Man: No Way Home, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 27,
    "poster": '/images/movies/nowayhome.jpg'
  },
  {
    "id": 28,
    "title": "Doctor Strange in the Multiverse of Madness",
    "phase": 4,
    "year": 2022,
    "director": "Sam Raimi",
    "characters": [
      "Doctor Strange",
      "Scarlet Witch"
    ],
    "synopsis": "Explore Doctor Strange in the Multiverse of Madness, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 28,
     "poster": '/images/movies/ds2.jpg'
  },
  {
    "id": 29,
    "title": "Thor: Love and Thunder",
    "phase": 4,
    "year": 2022,
    "director": "Taika Waititi",
    "characters": [
      "Thor",
      "Valkyrie"
    ],
    "synopsis": "Explore Thor: Love and Thunder, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 29,
     "poster": '/images/movies/thor4.jpg'
  },
  {
    "id": 30,
    "title": "Black Panther: Wakanda Forever",
    "phase": 4,
    "year": 2022,
    "director": "Ryan Coogler",
    "characters": [
      "Shuri",
      "Namor"
    ],
    "synopsis": "Explore Black Panther: Wakanda Forever, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 30,
      "poster": '/images/movies/bp2.jpg'
  },
  {
    "id": 31,
    "title": "Ant-Man and the Wasp: Quantumania",
    "phase": 5,
    "year": 2023,
    "director": "Peyton Reed",
    "characters": [
      "Ant-Man",
      "Wasp"
    ],
    "synopsis": "Explore Ant-Man and the Wasp: Quantumania, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 31,
    "poster": '/images/movies/antman&wasp.jpg'
  },
  {
    "id": 32,
    "title": "Guardians of the Galaxy Vol. 3",
    "phase": 5,
    "year": 2023,
    "director": "James Gunn",
    "characters": [
      "Rocket",
      "Star-Lord"
    ],
    "synopsis": "Explore Guardians of the Galaxy Vol. 3, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 32,
    "poster": '/images/movies/gog3.jpg'
  },
  {
    "id": 33,
    "title": "The Marvels",
    "phase": 5,
    "year": 2023,
    "director": "Nia DaCosta",
    "characters": [
      "Captain Marvel",
      "Ms. Marvel"
    ],
    "synopsis": "Explore The Marvels, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 33,
     "poster": '/images/movies/themarvel.jpg'
  },
  {
    "id": 34,
    "title": "Deadpool & Wolverine",
    "phase": 5,
    "year": 2024,
    "director": "Shawn Levy",
    "characters": [
      "Deadpool",
      "Wolverine"
    ],
    "synopsis": "Explore Deadpool & Wolverine, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 34,
       "poster": '/images/movies/dp&w.jpg'
  },
  {
    "id": 35,
    "title": "Captain America: Brave New World",
    "phase": 5,
    "year": 2025,
    "director": "Julius Onah",
    "characters": [
      "Captain America",
      "Red Hulk"
    ],
    "synopsis": "Explore Captain America: Brave New World, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 35,
           "poster": '/images/movies/ca4.jpg'
  },
  {
    "id": 36,
    "title": "Thunderbolts*",
    "phase": 5,
    "year": 2025,
    "director": "Jake Schreier",
    "characters": [
      "Yelena Belova",
      "Bucky Barnes"
    ],
    "synopsis": "Explore Thunderbolts*, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 36,
      "poster": '/images/movies/thunderbolts.jpg'
  },
  {
    "id": 37,
    "title": "The Fantastic Four: First Steps",
    "phase": 6,
    "year": 2025,
    "director": "Matt Shakman",
    "characters": [
      "Mister Fantastic",
      "Invisible Woman"
    ],
    "synopsis": "Explore The Fantastic Four: First Steps, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 37,
     "poster": '/images/movies/fantastic4.jpg'
  },
  {
    "id": 38,
    "title": "Spider-Man: Brand New Day",
    "phase": 6,
    "year": 2026,
    "director": "Destin Daniel Cretton",
    "characters": [
      "Spider-Man"
    ],
    "synopsis": "Explore Spider-Man: Brand New Day, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 38,
     "poster": '/images/movies/spider4.jpg'
  },
  {
    "id": 39,
    "title": "Avengers: Doomsday",
    "phase": 6,
    "year": 2026,
    "director": "Anthony and Joe Russo",
    "characters": [
      "Doctor Doom",
      "Thor"
    ],
    "synopsis": "Explore Avengers: Doomsday, a chapter of the Marvel Cinematic Universe.",
    "status": "Released",
    "storyOrder": 39,
       "poster": '/images/movies/avengers 4.jpg'
  },
  {
    "id": 40,
    "title": "Avengers: Secret Wars",
    "phase": 6,
    "year": 2027,
    "director": "Anthony and Joe Russo",
    "characters": [
      "Avengers"
    ],
    "synopsis": "Explore Avengers: Secret Wars, a chapter of the Marvel Cinematic Universe.",
    "status": "Upcoming",
    "storyOrder": 40,
       "poster": '/images/movies/avengers 6.jpg'
  }
];
