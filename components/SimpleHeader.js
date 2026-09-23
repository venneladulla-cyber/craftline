export default function SimpleHeader({ rightLabel }) {
  return (
    <div className="simple-header">
      <div className="label" style={{ fontFamily: "var(--font-fraunces)", fontSize: 16, fontWeight: 600, color: "var(--indigo-dark)" }}>
        CRAFTLINE
      </div>
      <div className="label">{rightLabel}</div>
    </div>
  );
}
