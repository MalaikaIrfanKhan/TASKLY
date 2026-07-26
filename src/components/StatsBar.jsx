import { useSelector } from "react-redux";
import { selectPinCount, selectPriorityCounts } from "../store/applicationsSlice";

function StatsBar() {
  const pinCount = useSelector(selectPinCount);
  const counts = useSelector(selectPriorityCounts);
  const stats = [["Pinned", pinCount], ["Low", counts.low], ["Medium", counts.medium], ["High", counts.high]];

  return (
    <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(([label, count]) => (
        <div key={label} className="rounded-lg border border-slate-200 bg-card px-3 py-3 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-2xl font-semibold text-brand-600">{count}</p>
          <p className="text-xs font-medium uppercase tracking-wide text-muted dark:text-slate-400">{label}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
