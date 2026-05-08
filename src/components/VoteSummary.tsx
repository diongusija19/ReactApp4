import { useVoteContext } from '../context/VoteContext';
import { VoteButton } from './VoteButton';

export function VoteSummary() {
  const { totalVotes, topItem, dispatch } = useVoteContext();

  return (
    <section className="summary" aria-label="Voting summary">
      <h2>Voting Summary</h2>
      <p>Total votes: {totalVotes}</p>
      <p>Current leader: {topItem ? `${topItem.title} (${topItem.votes})` : 'None'}</p>
      <VoteButton label="Reset All Votes" variant="reset" onClick={() => dispatch({ type: 'resetVotes' })} />
    </section>
  );
}
