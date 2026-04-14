import { useEffect, useRef, useState } from "react";
import AppRouter from "./Routes/AppRouter";
import Api from "./api/api_instance";
import { useDispatch } from "react-redux";
import { addUser } from "./Store/userSlice";
import RippleLoader from "./Components/Common/Loader/Loader";

function App() {
  const dispatch = useDispatch();
  const [checkingAuth, setCheckingAuth] = useState(true);



useEffect(() => {
  

  const fetchProfile = async () => {
    try {
      const res = await Api.get("/profile/view");
      if (res.status === 200) {
        dispatch(addUser(res.data));
      }
    } catch (error) {
      console.log("Not logged in");
    } finally {
      setCheckingAuth(false);
    }
  };

  fetchProfile();
}, []);

  // 🚨 Block app until auth check is done
  if (checkingAuth) return <RippleLoader />;

  return <AppRouter />;
}

export default App;