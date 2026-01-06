import './StatsCard.css';
const StatsCard = ({ label, value, variant = 'default' }) => {
  const variantClass = variant !== 'default' ? `stats-card--${variant}` : '';

  return (
    <div className={`stats-card ${variantClass}`}>
      <h3 className="stats-card-label">{label}</h3>
      <div className="stats-card-value">{value}</div>
    </div>
  );
};

export default StatsCard;