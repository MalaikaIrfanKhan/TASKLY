import { useSelector } from "react-redux";
import { Link } from "@tanstack/react-router";
import { selectPinnedEntries } from "../store/applicationsSlice";
import TaskCard from "./TaskCard";
import StatsBar from "./StatsBar";

function PinnedTasks() {
  const entries = useSelector(selectPinnedEntries);

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Pinned Tasks</h2>
        <p className="text-sm text-muted dark:text-slate-400">{entries.length} pinned task{entries.length === 1 ? "" : "s"} · manage priority below</p>
      </div>
      <StatsBar />
      {entries.length === 0 ? (
        <p className="text-muted dark:text-slate-400">No pinned tasks yet. <Link to="/tasks" className="font-medium text-brand-600 underline">Browse tasks</Link> and pin one.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {entries.map(({ task }) => <TaskCard key={task.id} task={task} showPriority />)}
        </div>
      )}
    </section>
  );
}

export default PinnedTasks;
