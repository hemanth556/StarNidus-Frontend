import { createElement, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CodeOutlined, DownOutlined, FileAddOutlined, FolderAddOutlined, HomeOutlined, InboxOutlined, LogoutOutlined, MenuOutlined, MessageOutlined, ReadOutlined, SettingOutlined, SolutionOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import star from "../../assets/star.png";
import { signOut } from "../../api/auth";
import { useToast } from "../../ContextApi/Toastprovider";
import { useChatRealtime } from "../../ContextApi/chatRealtime";
import { removeUser } from "../../Store/userSlice";
import HeaderMenu from "./HeaderMenu";

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-300";
const navLink = `flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-1 text-sm whitespace-nowrap text-gray-400 transition-colors hover:text-white ${focus}`;
const menuLink = `flex min-h-11 items-center gap-3 rounded-xl px-3 text-slate-200 hover:bg-white/10 hover:text-white aria-[current=page]:bg-indigo-400/15 aria-[current=page]:text-indigo-100 ${focus}`;

const sections = [
  { to: "/home", label: "Home", Icon: HomeOutlined },
  { to: "/blogs", label: "Blogs", Icon: ReadOutlined },
  { to: "/projects", label: "Projects", Icon: CodeOutlined },
  { to: "/collaborations", label: "Collaborations", Icon: TeamOutlined },
  { to: "/jobs", label: "Jobs", Icon: SolutionOutlined },
  { to: "/connections", label: "Connection", Icon: UserOutlined, private: true },
  { to: "/requests", label: "Requests", Icon: InboxOutlined, private: true },
  { to: "/messages", label: "Messages", Icon: MessageOutlined, private: true },
];

function HeaderLinks({ signedIn, jobsActive, unread, mobile = false }) {
  return sections.filter((item) => signedIn || !item.private).map(({ to, label, Icon }) => {
    const home = to === "/home";
    return (
      <li key={to}>
        <NavLink
          to={home && !signedIn ? "/welcome" : to}
          end={home}
          className={({ isActive }) => {
            const active = isActive || (to === "/jobs" && jobsActive);
            return `${mobile ? menuLink : navLink} ${active ? (mobile ? "bg-indigo-400/15 !text-indigo-100" : "!text-indigo-400") : ""}`;
          }}
        >
          <span aria-hidden="true" className={mobile ? "inline-flex" : "hidden lg:inline-flex"}>{createElement(Icon)}</span> {label}
          {to === "/messages" && unread > 0 && <span aria-label={`${unread} unread messages`} className="rounded-full bg-indigo-500 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">{unread > 99 ? "99+" : unread}</span>}
        </NavLink>
      </li>
    );
  });
}

export default function NavBar() {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [failedPhoto, setFailedPhoto] = useState(null);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { addToast } = useToast();
  const { unread } = useChatRealtime();
  const jobsActive = /^\/(jobs|applications|employer|admin\/companies)(?:\/|$)/.test(pathname);

  async function handleLogout() {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut();
      dispatch(removeUser());
      navigate("/welcome", { replace: true });
      addToast({ type: "success", message: "Logged out successfully" });
    } catch (error) {
      addToast({ type: "error", message: error?.response?.data?.message || "Logout failed" });
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gray-950 shadow-[inset_0_-1px_0_rgba(255,255,255,0.10)]">
      <div className="mx-auto grid h-[var(--app-header-height)] max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-[var(--page-gutter)]">
        <nav aria-label="Main navigation" className="justify-self-start md:hidden">
          <HeaderMenu
            align="start"
            label="Open navigation"
            triggerClass={`flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 ${focus}`}
            trigger={<><MenuOutlined aria-hidden="true" /> Menu{unread > 0 && <span aria-label="Unread messages" className="size-2 rounded-full bg-indigo-400" />}</>}
          >
            <HeaderLinks signedIn={Boolean(user)} jobsActive={jobsActive} unread={unread} mobile />
          </HeaderMenu>
        </nav>

        <Link to={user ? "/home" : "/welcome"} aria-label="StarNidus home" className={`w-fit rounded-full md:justify-self-start ${focus}`}>
          <img src={star} alt="" className="size-12 rounded-full object-cover md:size-14" />
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center justify-center gap-3 lg:gap-5">
            <HeaderLinks signedIn={Boolean(user)} jobsActive={jobsActive} unread={unread} />
          </ul>
        </nav>

        <div className="justify-self-end">
          {user ? (
            <HeaderMenu
              label="Profile menu"
              triggerClass={`flex min-h-11 items-center gap-2 rounded-xl px-1.5 text-sm text-slate-300 hover:bg-white/5 ${focus}`}
              trigger={(
                <>
                  <span className="hidden max-w-24 truncate lg:block">{user.firstName}</span>
                  <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-indigo-950 text-indigo-100">
                    {user.photoUrl && failedPhoto !== user.photoUrl
                      ? <img src={user.photoUrl} alt="" className="size-full object-cover" onError={() => setFailedPhoto(user.photoUrl)} />
                      : <UserOutlined aria-hidden="true" />}
                  </span>
                  <span aria-hidden="true" className="hidden text-[9px] sm:inline-flex"><DownOutlined /></span>
                </>
              )}
            >
              <li><NavLink to="/profile" className={menuLink}><UserOutlined aria-hidden="true" /> Profile</NavLink></li>
              <li><NavLink to="/blogs/me/posts/new" className={menuLink}><FileAddOutlined aria-hidden="true" /> Add blogs</NavLink></li>
              <li><NavLink to="/projects/me/new" className={menuLink}><FolderAddOutlined aria-hidden="true" /> Add projects</NavLink></li>
              <li><NavLink to="/collaborations/new" className={menuLink}><TeamOutlined aria-hidden="true" /> Create collaboration</NavLink></li>
              <li><NavLink to="/settings" className={menuLink}><SettingOutlined aria-hidden="true" /> Settings</NavLink></li>
              <li className="mt-1 border-t border-white/10 pt-1">
                <button type="button" onClick={handleLogout} disabled={isSigningOut} className={`flex min-h-10 w-full items-center gap-2 rounded-xl px-3 text-red-300 hover:bg-red-500/10 disabled:opacity-60 ${focus}`}>
                  <LogoutOutlined aria-hidden="true" /> {isSigningOut ? "Logging out..." : "Logout"}
                </button>
              </li>
            </HeaderMenu>
          ) : <Link to="/login" className={`rounded-xl px-3 py-2 text-sm font-semibold text-indigo-200 hover:bg-indigo-400/10 ${focus}`}>Sign in</Link>}
        </div>
      </div>
    </header>
  );
}
