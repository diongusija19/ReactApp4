import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App voting flow', () => {
  it('updates item votes and summary from shared state', async () => {
    const user = userEvent.setup();
    render(<App />);

    const upvoteButtons = screen.getAllByRole('button', { name: 'Upvote' });
    await user.click(upvoteButtons[0]);
    await user.click(upvoteButtons[0]);

    expect(screen.getByText(/Total votes: 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Current leader: Inception \(2\)/i)).toBeInTheDocument();
  });

  it('resets votes from summary action', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Upvote' })[1]);
    await user.click(screen.getByRole('button', { name: 'Reset All Votes' }));

    expect(screen.getByText(/Total votes: 0/i)).toBeInTheDocument();
  });
});
