import { useVoteContext } from '../context/VoteContext';
import type { VoteItem } from '../types';
import { VoteButton } from './VoteButton';

type VoteItemCardProps = {
  item: VoteItem;
};

export function VoteItemCard({ item }: VoteItemCardProps) {
  const { dispatch } = useVoteContext();

  return (
    <article className="vote-card" data-testid={`vote-card-${item.id}`}>
      <h3>{item.title}</h3>
      <p>{item.category}</p>
      <p>
        Votes: <strong>{item.votes}</strong>
      </p>
      <div className="vote-actions">
        <VoteButton
          label="Upvote"
          variant="up"
          onClick={() => dispatch({ type: 'upvote', payload: { id: item.id } })}
        />
        <VoteButton
          label="Downvote"
          variant="down"
          onClick={() => dispatch({ type: 'downvote', payload: { id: item.id } })}
        />
      </div>
    </article>
  );
}
