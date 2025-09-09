import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <section className="relative w-[70%] mx-auto">
      <Outlet />
    </section>
  );
};

export default MainLayout;
