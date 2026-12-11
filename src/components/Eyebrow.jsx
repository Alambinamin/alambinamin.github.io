export default function Eyebrow({ children, className = '' }) {
  return (
    <div className={`eyebrow ${className}`}>
      <span className="morse-mark" aria-hidden="true">
        <i />
        <i />
        <i className="dash" />
        <i />
      </span>
      <span>{children}</span>
    </div>
  );
}
