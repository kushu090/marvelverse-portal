import { InfinityStone } from '../models/infinity-stone.model';

export const INFINITY_STONES: InfinityStone[] = [

  {
    id: 'space',
    name: 'Space Stone',
    color: '#2196f3',
    artifact: 'Tesseract',
    power: 'Control over space and teleportation',
    description:
      'The Space Stone allows its wielder to manipulate space and travel across vast distances.',
    history:
      'The Space Stone was contained within the Tesseract. It appeared in Captain America: The First Avenger and later became central to the events of The Avengers and Avengers: Infinity War.',
    characters: [
      'Red Skull',
      'Loki',
      'Nick Fury',
      'Thanos'
    ],
    movies: [
      'Captain America: The First Avenger',
      'The Avengers',
      'Captain Marvel',
      'Avengers: Infinity War'
    ],
    image: '/images/stones/space-stone.jpg'
  },

  {
    id: 'mind',
    name: 'Mind Stone',
    color: '#ffd600',
    artifact: 'Loki’s Scepter / Vision',
    power: 'Mental influence and intelligence enhancement',
    description:
      'The Mind Stone possesses immense mental energy and can influence minds.',
    history:
      'The Mind Stone was hidden within Loki’s Scepter and later became part of Vision.',
    characters: [
      'Loki',
      'Vision',
      'Scarlet Witch',
      'Thanos'
    ],
    movies: [
      'The Avengers',
      'Avengers: Age of Ultron',
      'Avengers: Infinity War'
    ],
    image: '/images/stones/mind-stone.jpg'
  },

  {
    id: 'reality',
    name: 'Reality Stone',
    color: '#f44336',
    artifact: 'Aether',
    power: 'Manipulation of reality',
    description:
      'The Reality Stone allows its wielder to alter reality itself.',
    history:
      'The Reality Stone appeared as the Aether in Thor: The Dark World and was later collected by Thanos.',
    characters: [
      'Malekith',
      'Jane Foster',
      'Thanos'
    ],
    movies: [
      'Thor: The Dark World',
      'Avengers: Infinity War'
    ],
    image: '/images/stones/reality-stone.jpg'
  },

  {
    id: 'power',
    name: 'Power Stone',
    color: '#9c27b0',
    artifact: 'Orb',
    power: 'Extraordinary destructive energy',
    description:
      'The Power Stone grants immense destructive power.',
    history:
      'The Power Stone was discovered inside an Orb and became central to Guardians of the Galaxy.',
    characters: [
      'Star-Lord',
      'Ronan',
      'Thanos'
    ],
    movies: [
      'Guardians of the Galaxy',
      'Avengers: Infinity War'
    ],
    image: '/images/stones/power-stone.jpg'
  },

  {
    id: 'time',
    name: 'Time Stone',
    color: '#4caf50',
    artifact: 'Eye of Agamotto',
    power: 'Manipulation of time',
    description:
      'The Time Stone allows its wielder to manipulate the flow of time.',
    history:
      'Doctor Strange used the Time Stone through the Eye of Agamotto before surrendering it to Thanos.',
    characters: [
      'Doctor Strange',
      'Thanos'
    ],
    movies: [
      'Doctor Strange',
      'Avengers: Infinity War'
    ],
    image: '/images/stones/time-stone.jpg'
  },

  {
    id: 'soul',
    name: 'Soul Stone',
    color: '#ff9800',
    artifact: 'Vormir',
    power: 'Influence over souls',
    description:
      'The Soul Stone is associated with the essence of living beings.',
    history:
      'The Soul Stone was hidden on Vormir and required a terrible sacrifice to obtain.',
    characters: [
      'Red Skull',
      'Thanos',
      'Gamora',
      'Black Widow'
    ],
    movies: [
      'Avengers: Infinity War',
      'Avengers: Endgame'
    ],
    image: '/images/stones/soul-stone.jpg'
  }

];