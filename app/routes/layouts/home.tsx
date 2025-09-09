import { Outlet } from "react-router";
import Hero from "~/components/Hero";
const HomeLayout = () => {
  return (
    <>
      <Hero />
      <section className="relative w-[70%] mx-auto">
        <Outlet />
      </section>
    </>
  );
};

export default HomeLayout;
