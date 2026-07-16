
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";


const Protected = ({ children }) => {
  const { user, loading } = useAuth();


// console.log("USER:", user);
// console.log("LOADING:", loading);

  if(loading){
    return <h1>Loading...</h1>
  }

   if (!user) {
     return <Navigate to="/login" />;
   }


  return children;
};

export default Protected;
