import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  BankOutlined,
  CodeOutlined,
  SolutionOutlined,
  FileTextOutlined,
  ReadOutlined,
  HomeOutlined,
  TeamOutlined,
  UserAddOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
} from "@ant-design/icons";
import star from "./../../assets/star.png"
import { signOut } from "../../api/auth";
import { useToast } from "../../ContextApi/Toastprovider";
import { removeUser } from "../../Store/userSlice";

const DEFAULT_PROFILE =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400";

function NavBar() {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();

  const user = useSelector((state) => state.user);
  const photoUrl = user?.photoUrl || DEFAULT_PROFILE;

  const handleLogout = async () => {
    if (isSigningOut) return;

    setIsSigningOut(true);
    try {
      await signOut();
      dispatch(removeUser());
      navigate("/welcome");

      addToast({
        type: "success",
        message: "Logged out successfully",
      });
    } catch (err) {
      addToast({
        type: "error",
        message:
          err?.response?.data?.message ||
          err?.message ||
          "Logout failed",
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  const navItems = [
    { to: "/home", label: "Home", icon: <HomeOutlined /> },
    { to: "/connections", label: "Connections", icon: <TeamOutlined /> },
    { to: "/requests", label: "Requests", icon: <UserAddOutlined /> },
    { to: "/blogs", label: "Blogs", icon: <ReadOutlined /> },
    { to: "/projects", label: "Projects", icon: <CodeOutlined /> },
    { to: "/collaborations", label: "Collaborations", icon: <SolutionOutlined /> },
  ];

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-white/10 bg-gray-950">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          {/* LEFT */}
         <div className="flex items-center gap-3">
           <Link to={"/home"} >
                <img
                  src={star}
                  alt="logo"
                  className="h-14 w-14 rounded-full object-cover"
                />
              </Link>
              
          {/* <Link to="/home" className="text-lg font-bold hidden md:block">
            <span className="text-white">Star</span>
            <span className="ml-1 text-indigo-400">Nidus</span>
          </Link> */}
         </div>

          {/* CENTER */}
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-1 text-sm transition ${location.pathname === item.to
                    ? "text-indigo-400"
                    : "text-gray-400 hover:text-white"
                  }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-gray-300 sm:block">
              {user?.firstName || "User"}
            </span>

            <div className="dropdown dropdown-end">
              <button tabIndex={0}>
                <img
                  src={photoUrl}
                  alt="profile"
                  className="h-10 w-10 rounded-full object-cover"
                />
              </button>

              <ul className="menu dropdown-content z-[9999] mt-4 w-64 rounded-2xl border border-white/10 bg-gray-950/95 p-2 text-white shadow-2xl backdrop-blur-xl">
                <li className="mb-1 px-2 py-2">
                  <div className="rounded-xl bg-white/5 px-3 py-3">
                    {/* <p className="truncate text-sm font-semibold text-white">
                      {fullName}
                    </p>
                    <p className="truncate text-xs text-gray-400">
                      {user?.role || "Developer"}
                    </p> */}
                    <p className="mt-1 truncate text-sm font-semibold text-white">
                      {user?.emailId || "Manage your account"}
                    </p>
                  </div>
                </li>

                <li>
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 rounded-xl hover:bg-white/10"
                  >
                    <UserOutlined />
                    Profile
                  </Link>
                </li>

                <li>
                  <Link
                    to="/settings"
                    className="flex items-center gap-3 rounded-xl hover:bg-white/10"
                  >
                    <SettingOutlined />
                    Settings
                  </Link>
                </li>

                <li>
                  <Link
                    to="/employer/jobs"
                    className="flex items-center gap-3 rounded-xl hover:bg-white/10"
                  >
                    <BankOutlined />
                    Manage jobs
                  </Link>
                </li>

                <li>
                  <Link
                    to="/applications"
                    className="flex items-center gap-3 rounded-xl hover:bg-white/10"
                  >
                    <FileTextOutlined />
                    My Applications
                  </Link>
                </li>

                <li className="mt-1 border-t border-white/10 pt-1">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300"
                    disabled={isSigningOut}
                  >
                    <LogoutOutlined />
                    {isSigningOut ? "Logging out..." : "Logout"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE SPEED DIAL */}
      <div className="fixed bottom-6 right-6 md:hidden z-50">
        <div className="fab fab-flower">

          {/* MAIN BUTTON */}
          <div
            tabIndex={0}
            role="button"
            className="btn btn-circle btn-lg bg-indigo-500 text-white border-none shadow-lg"
          >
            ☰
          </div>

          {/* ACTION BUTTONS */}
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-label={item.label}
              className={`btn btn-circle btn-lg 
                 ${location.pathname === item.to
                  ? "bg-indigo-500 text-white"
                  : "bg-white/10 text-white backdrop-blur-md"} 
                      border border-white/10 shadow-md`}
            >
              {item.icon}
            </Link>
          ))}

          {/* PROFILE BUTTON */}
          <Link
            to="/profile"
            className="btn btn-circle btn-lg bg-white/10 border border-white/10 shadow-md"
          >
            <img
              src={photoUrl}
              className="w-8 h-8 rounded-full object-cover"
              alt=""
            />
          </Link>

        </div>
      </div>
    </>
  );
}

export default NavBar;
