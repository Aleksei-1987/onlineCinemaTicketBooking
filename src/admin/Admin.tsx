import s from "./Admin.module.css";
import Index from "./pages/index/Index";
import Login from "./pages/login/Login";

const Admin = () => {
  return (
    <div className={s.wrapper}>
      <Login />
      <Index />
    </div>
  );
};

export default Admin;
