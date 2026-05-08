import { createContext, useContext, useMemo, useReducer, type PropsWithChildren } from 'react';
import { seedItems } from '../data/seedItems';
import { voteReducer } from './voteReducer';
import type { VoteAction, VoteItem } from '../types';

type VoteContextValue = {
  items: VoteItem[];
  dispatch: React.Dispatch<VoteAction>;
  totalVotes: number;
  topItem: VoteItem | null;
};

const VoteContext = createContext<VoteContextValue | undefined>(undefined);

export function VoteProvider({ children }: PropsWithChildren) {
  const [items, dispatch] = useReducer(voteReducer, seedItems);

  const value = useMemo(() => {
    // Derive summary data once per state update to avoid repeated calculations in consumers.
    const totalVotes = items.reduce((sum, item) => sum + item.votes, 0);
    const topItem = [...items].sort((a, b) => b.votes - a.votes)[0] ?? null;

    return { items, dispatch, totalVotes, topItem };
  }, [items]);

  return <VoteContext.Provider value={value}>{children}</VoteContext.Provider>;
}

export function useVoteContext() {
  const context = useContext(VoteContext);
  if (!context) {
    throw new Error('useVoteContext must be used within VoteProvider');
  }

  return context;
}
