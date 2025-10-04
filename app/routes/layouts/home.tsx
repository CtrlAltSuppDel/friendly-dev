import { Outlet } from "react-router";
import Hero from "~/components/Hero";
const HomeLayout = () => {
  return (
    <>
      <Hero />
      <div className="w-[70%] mx-auto space-y-80 mb-12">
        <Outlet />
      </div>
    </>
  );
};

export default HomeLayout;
