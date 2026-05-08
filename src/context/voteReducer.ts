import type { VoteAction, VoteItem } from '../types';

export function voteReducer(state: VoteItem[], action: VoteAction): VoteItem[] {
  switch (action.type) {
    case 'upvote':
      // Keep updates immutable so components can react to state identity changes.
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, votes: item.votes + 1 } : item
      );
    case 'downvote':
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, votes: Math.max(item.votes - 1, 0) }
          : item
      );
    case 'resetVotes':
      return state.map((item) => ({ ...item, votes: 0 }));
    default:
      return state;
  }
}
