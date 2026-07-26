import { createFileRoute } from "@tanstack/react-router";
import TasksList from "../../components/TasksList";

export const Route = createFileRoute("/_authenticated/tasks")({ component: TasksPage });
function TasksPage() { return <TasksList />; }
