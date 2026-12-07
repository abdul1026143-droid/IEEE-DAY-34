
interface StatisticCardProps {
  value: string;
  label: string;
}

function StatisticCard({ value, label }: StatisticCardProps) {
  return (
    <div className="stat-card">
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  );
}

export default StatisticCard;
