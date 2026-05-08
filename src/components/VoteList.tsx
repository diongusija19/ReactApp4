import { useVoteContext } from '../context/VoteContext';
import { VoteItemCard } from './VoteItemCard';

export function VoteList() {
  const { items } = useVoteContext();

  return (
    <section className="vote-grid" aria-label="Vote items">
      {items.map((item) => (
        <VoteItemCard key={item.id} item={item} />
      ))}
    </section>
  );
}
