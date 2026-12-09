import { useEffect, useState } from "react";
import AppRouter from "./Routes/AppRouter";
import Api from "./api/api_instance";
import { useDispatch } from "react-redux";
import { addUser } from "./Store/userSlice";
import RippleLoader from "./Components/Common/Loader/Loader";
import ErrorState from "./Components/Common/ErroeState";

function App() {
  const dispatch = useDispatch();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [serverError, setServerError] = useState(false);

  const fetchProfile = async () => {
    setCheckingAuth(true);
    setServerError(false);

    try {
      const res = await Api.get("/profile/view");

      if (res.status === 200) {
        dispatch(addUser(res.data));
      }
    } catch (error) {
      const status = error.response?.status;

      if (status === 401 || status === 403||status===400) {
        console.log("Not logged in");
      } else {
        setServerError(true);
      }
    } finally {
      setCheckingAuth(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (checkingAuth) return <RippleLoader />;

  if (serverError) {
    return <ErrorState onRetry={fetchProfile} title="Server Unavailable" message="StarNidus is unable to reach the server right now. 
           the backend may be temporarily down." loading={checkingAuth} height="min-h-[100vh]" />;
  }

  return <AppRouter />;
}

export default App;