import { useNavigate } from "react-router-dom";



const UserPage = () => {

  const navigate=useNavigate()

  return (
    <>
      <h1>Welcome Normal User</h1>
      {/* <button onClick={(()=>navigate("/employer"))} >Become an employer</button> */}
    </>
  );
};
export default UserPage;
