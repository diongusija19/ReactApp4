import { VoteList } from './components/VoteList';
import { VoteSummary } from './components/VoteSummary';
import { VoteProvider } from './context/VoteContext';

export default function App() {
  return (
    <VoteProvider>
      <main className="container">
        <header>
          <h1>Reusable Voting App</h1>
          <p>Vote on your favorite movies, books, and tools.</p>
        </header>
        <VoteSummary />
        <VoteList />
      </main>
    </VoteProvider>
  );
}
