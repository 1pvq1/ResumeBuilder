export default function ArrayItemToolbar({
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onRemove,
}: {
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="pg-resume-editor__array-actions">
      <button type="button" className="c-button c-button--secondary" onClick={onMoveUp} disabled={!canMoveUp}>
        Up
      </button>
      <button type="button" className="c-button c-button--secondary" onClick={onMoveDown} disabled={!canMoveDown}>
        Down
      </button>
      <button type="button" className="c-button c-button--secondary" onClick={onRemove}>
        Remove
      </button>
    </div>
  );
}
