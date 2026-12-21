import type { ScanStepProps } from "./components/ScanProgress/ScanProgress";

export const repos = [
  {
    id: 'web-platform',
    owner: 'acme',
    name: 'web-platform',
    stack: 'React, TypeScript',
    updated: 'Updated 2 hours ago',
    score: 82,
  },
  {
    id: 'design-system',
    owner: 'acme',
    name: 'design-system',
    stack: 'React, Storybook',
    updated: 'Updated yesterday',
    score: 94,
  },
  {
    id: 'api-service',
    owner: 'acme',
    name: 'api-service',
    stack: 'Node, TypeScript',
    updated: 'Updated 3 days ago',
    score: 71,
  },
];

export const codeLines = [
  { number: 40, code: '<article className="product">' },
  { number: 41, code: '  <h2>{product.name}</h2>' },
  { number: 42, code: '  <img src={product.image} />', highlighted: true },
  { number: 43, code: '</article>' },
];

export const findingsCount = 24;

export const scanSteps:ScanStepProps[] = [
  { id: 'clone', label: 'Cloning repository', status: 'done' },
  { id: 'index', label: 'Indexing files', status: 'done' },
  { id: 'analyz', label: 'Analyzing accessibility', status: 'inProgress' },
  { id: 'practice', label: 'Best practices', status: 'waiting' },
  { id: 'code', label: 'Code smells', status: 'waiting' },
  { id: 'summar', label: 'Summarizing', status: 'waiting' },
];

export const scanPercent = 45;