import { describe, expect, it } from 'vitest';
import { voteReducer } from './voteReducer';
import { seedItems } from '../data/seedItems';

describe('voteReducer', () => {
  it('increments votes on upvote', () => {
    const state = voteReducer(seedItems, { type: 'upvote', payload: { id: 'tool-react' } });
    const target = state.find((item) => item.id === 'tool-react');
    expect(target?.votes).toBe(1);
  });

  it('does not allow votes below zero', () => {
    const state = voteReducer(seedItems, { type: 'downvote', payload: { id: 'book-clean-code' } });
    const target = state.find((item) => item.id === 'book-clean-code');
    expect(target?.votes).toBe(0);
  });

  it('resets all votes', () => {
    const withVotes = voteReducer(seedItems, { type: 'upvote', payload: { id: 'movie-inception' } });
    const reset = voteReducer(withVotes, { type: 'resetVotes' });
    expect(reset.every((item) => item.votes === 0)).toBe(true);
  });
});
