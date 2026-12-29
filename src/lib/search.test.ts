import { describe, expect, it } from 'vitest';
import { markdownHeadings, searchPosts } from './search';

const posts = [
  { title: 'Why I love PlantUML diagrams', description: 'Text files next to the code.', terms: ['Diagrams', 'C4'] },
  { title: 'Unhappy paths', description: 'Return a Result.', terms: ['C#', 'railway-oriented programming'] },
];
const titles = (query: string) => searchPosts(posts, query).map((post) => post.title);

describe('searchPosts', () => {
  it('finds title, summary, and hidden terms, whatever the case', () => {
    expect(titles('plantuml')).toEqual(['Why I love PlantUML diagrams']);
    expect(titles('RESULT')).toEqual(['Unhappy paths']);
    expect(titles('c4')).toEqual(['Why I love PlantUML diagrams']);
    expect(titles('railway')).toEqual(['Unhappy paths']);
  });

  it('needs every word, in any order and field', () => {
    expect(titles('c4 plantuml')).toEqual(['Why I love PlantUML diagrams']);
    expect(titles('c4 railway')).toEqual([]);
  });

  it('returns everything for an empty query and nothing for a miss', () => {
    expect(titles('  ')).toHaveLength(2);
    expect(titles('kubernetes')).toEqual([]);
  });
});

describe('markdownHeadings', () => {
  it('reads headings of every level', () => {
    expect(markdownHeadings('## The bug\n\ntext\n\n### A detail  \n')).toEqual(['The bug', 'A detail']);
  });

  it('skips comments inside code blocks', () => {
    expect(markdownHeadings('## Run it\n\n```bash\n# not a heading\nnpm test\n```\n\n## Done')).toEqual(['Run it', 'Done']);
  });

  it('copes with an empty post', () => {
    expect(markdownHeadings(undefined)).toEqual([]);
  });
});
