
import { lazy, Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import NavBar from "../Components/Common/NavBar";
import { Outlet, useMatch } from "react-router-dom";
import Loader from "../Components/Common/Loader/Loader";
import { useLoader } from "../ContextApi/LoaderProvider";
import { useToast } from "../ContextApi/Toastprovider";
import { saveCelebrationDismissal } from "../api/profile";
import { dismissCelebration } from "../Store/userSlice";

const CelebrationModal = lazy(() => import("../Components/Common/CelebrationModal"));

function MainPage() {
  // ✅ get real loading state
  const { loading } = useLoader();
  const { addToast } = useToast();
  const dispatch = useDispatch();
  const celebration = useSelector((state) => state.user?.celebration);
  const firstName = useSelector((state) => state.user?.firstName);
  const isPreviewPage = useMatch("/testing");

  async function handleCelebrationDismissal() {
    try {
      await saveCelebrationDismissal(celebration.id);
      dispatch(dismissCelebration(celebration.id));
    } catch {
      addToast({ type: "error", message: "Couldn't save your celebration dismissal." });
    }
  }

  return (
    <div className="min-h-screen  bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      <NavBar />

      {celebration && !isPreviewPage && (
        <Suspense fallback={null}>
          <CelebrationModal
            key={celebration.id}
            firstName={firstName}
            birthday={celebration.birthday}
            anniversaryYears={celebration.anniversaryYears}
            onDismiss={handleCelebrationDismissal}
          />
        </Suspense>
      )}

      {/* CONTENT AREA */}
      <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
        
       
        {loading && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <Loader />
          </div>
        )}

      
        <div className="h-full overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainPage;

