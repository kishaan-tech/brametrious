export default function CTAButton() {
  const handleClick = () => {
    const el = document.getElementById('application-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div style={{ padding: '8px 16px' }}>
      <button type="button" className="tactical-button" onClick={handleClick}>
        Apply <span className="button-red-text">Now</span>
      </button>
    </div>
  );
}
