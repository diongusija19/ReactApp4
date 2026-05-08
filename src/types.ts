export type VoteItem = {
  id: string;
  title: string;
  category: string;
  votes: number;
};

export type VoteAction =
  | { type: 'upvote'; payload: { id: string } }
  | { type: 'downvote'; payload: { id: string } }
  | { type: 'resetVotes' };
