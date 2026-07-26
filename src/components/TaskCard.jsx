import { useDispatch, useSelector } from "react-redux";
import { pinTask, unpinTask, setPriority } from "../store/applicationsSlice";

const PRIORITIES = ["low", "medium", "high"];

function TaskCard({ task, showPriority = false }) {
  const dispatch = useDispatch();
  const entry = useSelector((state) => state.applications.items[task.id]);
  const isPinned = Boolean(entry);

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-white">{task.title}</h3>
          <p className="mt-1 text-sm text-brand-600">Task #{task.id}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${task.completed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
          {task.completed ? "Completed" : "Open"}
        </span>
      </div>

      <p className="mb-4 flex-1 text-sm text-muted dark:text-slate-400">{task.description}</p>

      <div className="mb-4 border-t border-slate-100 pt-3 text-sm dark:border-slate-800">
        <span className="text-muted dark:text-slate-400">Priority: </span>
        <span className="font-medium capitalize text-ink dark:text-white">{entry?.priority || task.priority}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {isPinned ? (
          <button type="button" onClick={() => dispatch(unpinTask(task.id))} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800">
            Unpin
          </button>
        ) : (
          <button type="button" onClick={() => dispatch(pinTask(task))} className="rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            Pin task
          </button>
        )}

        {showPriority && isPinned && (
          <select value={entry.priority} onChange={(e) => dispatch(setPriority({ id: task.id, priority: e.target.value }))} className="rounded-md border border-slate-300 bg-white px-2 py-2 text-sm capitalize dark:border-slate-600 dark:bg-slate-950">
            {PRIORITIES.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
          </select>
        )}
      </div>
    </article>
  );
}

export default TaskCard;
