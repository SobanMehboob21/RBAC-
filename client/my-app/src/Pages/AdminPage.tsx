import { useNavigate } from "react-router-dom";

const AdminPage = () => {
  const navigate=useNavigate()
  return (
    <>
    <h1>Admin</h1>
    <button onClick={(()=>navigate("/pending"))}>Pending</button>
    <button onClick={(()=>navigate("/approved"))}>Approved</button>
    
    </>
  );
};
export default AdminPage;