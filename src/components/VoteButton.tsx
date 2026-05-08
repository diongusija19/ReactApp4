type VoteButtonProps = {
  label: string;
  onClick: () => void;
  variant?: 'up' | 'down' | 'reset';
};

export function VoteButton({ label, onClick, variant = 'up' }: VoteButtonProps) {
  return (
    <button className={`vote-button vote-button--${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
