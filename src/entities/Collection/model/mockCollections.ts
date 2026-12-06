import type { Collection } from './types';

const baseCollections: Collection[] = [
  {
    id: '1',
    title: 'Что такое Virtual DOM, и как он работает? Митап True Tech Go',
    tags: ['Frontend', 'Mobile', 'Mobile'],
    access: 'Для участников',
    questionsCount: 30,
    specializations: ['Software tester', 'Fullstack'],
  },
  {
    id: '2',
    title: 'Что такое Virtual DOM, и как он работает? Митап True Tech Go',
    tags: ['Frontend', 'Mobile', 'Mobile'],
    access: 'Для участников',
    questionsCount: 30,
    specializations: ['Software tester', 'Fullstack'],
  },
  {
    id: '3',
    title: 'Что такое Virtual DOM, и как он работает? Митап True Tech Go',
    tags: ['Frontend', 'Mobile', 'Mobile'],
    access: 'Для участников',
    questionsCount: 30,
    specializations: ['Software tester', 'Fullstack'],
  },
  {
    id: '4',
    title: 'Что такое Virtual DOM, и как он работает? Митап True Tech Go',
    tags: ['Frontend', 'Mobile', 'Mobile'],
    access: 'Для всех',
    questionsCount: 30,
    specializations: [
      'Software tester',
      'Fullstack',
      'Python Backend Developer',
      'Software tester',
      'Fullstack',
    ],
  },
  {
    id: '5',
    title: 'Что такое Virtual DOM, и как он работает? Митап True Tech Go',
    tags: ['Frontend', 'Mobile', 'Mobile'],
    access: 'Для участников',
    questionsCount: 30,
    specializations: ['Software tester', 'Fullstack'],
  },
  {
    id: '6',
    title: 'Что такое Virtual DOM, и как он работает? Митап True Tech Go',
    tags: ['Frontend', 'Mobile', 'Mobile'],
    access: 'Для всех',
    questionsCount: 30,
    specializations: ['Software tester', 'Fullstack'],
  },
];

export const mockCollections: Collection[] = Array.from(
  { length: 12 },
  (_, index) => ({
    ...baseCollections[index % baseCollections.length],
    id: String(index + 1),
  }),
);