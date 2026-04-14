import { createContext, useContext, useState } from "react";
import Loader from "../Components/Common/Loader/Loader";

const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {
//   const [showLoader, setShowLoader] = useState(false);

//   const setLoad = () => setShowLoader(true);
//   const removeLoad = () => setShowLoader(false);

// the above was my approch but it will create a bug if multiple api calls
//eg:
//setLoad();   // API 1
//setLoad();   // API 2

//removeLoad(); // API 1 finishes ❌ loader disappears but API 2 is still running 


//counter approch
const [count, setCount] = useState(0);

const setLoad = () => {
  setCount(prev => prev + 1);
};

const removeLoad = () => {
  setCount(prev => Math.max(prev - 1, 0));
};

const showLoader = count > 0; //if count is greater than 1 some api is running

  return (
    <LoaderContext.Provider value={{ setLoad, removeLoad }}>
      {showLoader && <Loader type="page" />}
      {children}
    </LoaderContext.Provider>
  );
};


export const useLoader = () => useContext(LoaderContext);