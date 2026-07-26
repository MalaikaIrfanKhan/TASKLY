import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import { selectPinCount } from "../store/applicationsSlice";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const pinnedCount = useSelector(selectPinCount);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const linkBase = "rounded-md px-3 py-2 text-sm font-medium transition";
  const active = "bg-brand-600 text-white";
  const idle = "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800";

  function handleLogout() { dispatch(logout()); navigate({ to: "/login" }); }

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-card/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <div className="flex items-center gap-6">
          <Link to={user ? "/tasks" : "/login"} className="text-lg font-semibold text-brand-600">Taskly</Link>
          {user && <nav className="flex gap-1">
            <Link to="/tasks" className={`${linkBase} ${pathname === "/tasks" ? active : idle}`}>Tasks</Link>
            <Link to="/pinned" className={`${linkBase} ${pathname === "/pinned" ? active : idle}`}>Pinned{pinnedCount > 0 ? ` (${pinnedCount})` : ""}</Link>
          </nav>}
        </div>
        <div className="flex items-center gap-3">
          {user && <><span className="hidden text-sm text-muted sm:inline dark:text-slate-400">{user.firstName} {user.lastName}</span><button type="button" onClick={handleLogout} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800">Log out</button></>}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
