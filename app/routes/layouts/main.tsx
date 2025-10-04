import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="w-[70%] mx-auto">
      <Outlet />
    </div>
  );
};

export default MainLayout;
