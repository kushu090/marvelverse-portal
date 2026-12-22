import { MarvelQuizQuestion } from '../models/marvel-quiz.model';

export const MARVEL_QUIZ_QUESTIONS: MarvelQuizQuestion[] = [

  // IRON MAN

  {
    id: 1,
    category: 'Iron Man',
    question: 'What is the real name of Iron Man?',
    options: [
      'Steve Rogers',
      'Tony Stark',
      'Bruce Banner',
      'Peter Parker'
    ],
    correctAnswer: 1,
    explanation: 'Tony Stark is the inventor and superhero known as Iron Man.'
  },
  {
    id: 2,
    category: 'Iron Man',
    question: 'Which movie introduced Iron Man to the MCU?',
    options: [
      'Iron Man 2',
      'The Avengers',
      'Iron Man',
      'Captain America: Civil War'
    ],
    correctAnswer: 2,
    explanation: 'Iron Man was released in 2008 and launched the MCU.'
  },
  {
    id: 3,
    category: 'Iron Man',
    question: 'Who portrays Tony Stark in the MCU?',
    options: [
      'Chris Evans',
      'Robert Downey Jr.',
      'Chris Hemsworth',
      'Mark Ruffalo'
    ],
    correctAnswer: 1,
    explanation: 'Robert Downey Jr. portrays Tony Stark.'
  },

  // AVENGERS

  {
    id: 4,
    category: 'Avengers',
    question: 'Who is the director of The Avengers (2012)?',
    options: [
      'James Gunn',
      'Joss Whedon',
      'Jon Favreau',
      'Ryan Coogler'
    ],
    correctAnswer: 1,
    explanation: 'Joss Whedon directed The Avengers.'
  },
  {
    id: 5,
    category: 'Avengers',
    question: 'Which villain attacks New York in The Avengers?',
    options: [
      'Thanos',
      'Ultron',
      'Loki',
      'Hela'
    ],
    correctAnswer: 2,
    explanation: 'Loki leads the invasion of New York.'
  },
  {
    id: 6,
    category: 'Avengers',
    question: 'Which movie features the villain Ultron?',
    options: [
      'Avengers: Endgame',
      'Avengers: Age of Ultron',
      'The Avengers',
      'Avengers: Infinity War'
    ],
    correctAnswer: 1,
    explanation: 'Ultron is the primary antagonist of Avengers: Age of Ultron.'
  },

  // INFINITY SAGA

  {
    id: 7,
    category: 'Infinity Saga',
    question: 'Which movie concludes the main Thanos storyline?',
    options: [
      'Avengers: Endgame',
      'Thor: Ragnarok',
      'Doctor Strange',
      'Iron Man 3'
    ],
    correctAnswer: 0,
    explanation: 'Avengers: Endgame resolves the central conflict with Thanos.'
  },
  {
    id: 8,
    category: 'Infinity Saga',
    question: 'Where is the Soul Stone located?',
    options: [
      'Asgard',
      'Vormir',
      'Wakanda',
      'Titan'
    ],
    correctAnswer: 1,
    explanation: 'The Soul Stone is located on Vormir.'
  },
  {
    id: 9,
    category: 'Infinity Saga',
    question: 'Which character uses the Time Stone?',
    options: [
      'Iron Man',
      'Doctor Strange',
      'Hulk',
      'Black Panther'
    ],
    correctAnswer: 1,
    explanation: 'Doctor Strange uses the Time Stone through the Eye of Agamotto.'
  },

  // MULTIVERSE SAGA

  {
    id: 10,
    category: 'Multiverse Saga',
    question: 'Which movie introduces Shang-Chi?',
    options: [
      'Eternals',
      'Shang-Chi and the Legend of the Ten Rings',
      'The Marvels',
      'Black Widow'
    ],
    correctAnswer: 1,
    explanation: 'Shang-Chi debuts in his 2021 solo film.'
  },
  {
    id: 11,
    category: 'Multiverse Saga',
    question: 'Which film features America Chavez?',
    options: [
      'Doctor Strange in the Multiverse of Madness',
      'Thor: Love and Thunder',
      'The Marvels',
      'Black Panther: Wakanda Forever'
    ],
    correctAnswer: 0,
    explanation: 'America Chavez appears in Doctor Strange in the Multiverse of Madness.'
  },
  {
    id: 12,
    category: 'Multiverse Saga',
    question: 'Which MCU film features Deadpool and Wolverine together?',
    options: [
      'Logan',
      'Deadpool 2',
      'Deadpool & Wolverine',
      'The Avengers'
    ],
    correctAnswer: 2,
    explanation: 'Deadpool & Wolverine brings the two characters together.'
  },

  // CHARACTERS

  {
    id: 13,
    category: 'Characters',
    question: 'Who is the God of Thunder?',
    options: [
      'Loki',
      'Thor',
      'Odin',
      'Heimdall'
    ],
    correctAnswer: 1,
    explanation: 'Thor is the Asgardian God of Thunder.'
  },
  {
    id: 14,
    category: 'Characters',
    question: 'What is the real name of Black Widow?',
    options: [
      'Wanda Maximoff',
      'Natasha Romanoff',
      'Carol Danvers',
      'Yelena Belova'
    ],
    correctAnswer: 1,
    explanation: 'Natasha Romanoff is the original MCU Black Widow.'
  },
  {
    id: 15,
    category: 'Characters',
    question: 'Who is known as the Sorcerer Supreme in Doctor Strange?',
    options: [
      'Wong',
      'The Ancient One',
      'Stephen Strange',
      'Mordo'
    ],
    correctAnswer: 1,
    explanation: 'The Ancient One holds the title during the events of Doctor Strange.'
  },

  // INFINITY STONES

  {
    id: 16,
    category: 'Infinity Stones',
    question: 'Which Infinity Stone is inside the Tesseract?',
    options: [
      'Mind Stone',
      'Space Stone',
      'Reality Stone',
      'Power Stone'
    ],
    correctAnswer: 1,
    explanation: 'The Tesseract contains the Space Stone.'
  },
  {
    id: 17,
    category: 'Infinity Stones',
    question: 'What color is the Time Stone?',
    options: [
      'Blue',
      'Red',
      'Green',
      'Purple'
    ],
    correctAnswer: 2,
    explanation: 'The Time Stone is green.'
  }
]
