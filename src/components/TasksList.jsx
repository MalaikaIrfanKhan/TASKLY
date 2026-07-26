import { useGetTasksQuery } from "../apis/tasksApi";
import TaskCard from "./TaskCard";

function TasksList() {
  const { data: tasks, isLoading, isError, error, refetch } = useGetTasksQuery();

  if (isLoading) return <p className="text-muted dark:text-slate-400" role="status">Loading tasks from DummyJSON…</p>;

  if (isError) return (
    <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
      <p>Could not load tasks: {error?.error || error?.data || "Unknown error"}</p>
      <button type="button" onClick={refetch} className="mt-2 font-medium underline">Try again</button>
    </div>
  );

  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">All Tasks</h2>
          <p className="text-sm text-muted dark:text-slate-400">{tasks.length} tasks · imported from DummyJSON</p>
        </div>
        <button type="button" onClick={refetch} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800">Refresh</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
      </div>
    </section>
  );
}

export default TasksList;
