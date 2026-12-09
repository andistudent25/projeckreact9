import "./EmptyState.css";

function EmptyState({ judul, pesan, onReset }) {
  return (
    <div className="empty">
      <div className="empty__icon" aria-hidden="true">📦</div>
      <h3 className="empty__judul">{judul}</h3>
      <p className="empty__pesan">{pesan}</p>
      {onReset && (
        <button className="empty__btn" onClick={onReset}>
          Reset filter
        </button>
      )}
    </div>
  );
}

export default EmptyState;
