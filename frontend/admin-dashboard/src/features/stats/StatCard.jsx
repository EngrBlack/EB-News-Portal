function StatCard({ stat }) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="stat-value">{stat?.value}</p>
          <p className="stat-label">{stat?.label}</p>
        </div>
        <stat.icon className={`${stat?.color} opacity-50`} size={24} />
      </div>
    </div>
  );
}

export default StatCard;
