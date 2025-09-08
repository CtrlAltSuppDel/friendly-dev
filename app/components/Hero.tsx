import { NavLink } from "react-router";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-400px)] flex items-center justify-center">
      <div className="flex flex-col h-full justify-center gap-2 lg:w-[50vw] w-[100vw]">
        <h1 className="text-5xl md:text-7xl font-bold ">I'm Daniel</h1>
        <p className="text-lg md:text-xl font-medium">Software Engineer</p>
        <p className="text-sm md:text-lg font-light italic text-left">
          I build modern, full-stack web applications with React !
        </p>
        <div className="flex gap-4 my-4 w-full">
          <NavLink to="/projects" className="btn-primary">
            View Projects
          </NavLink>
          <NavLink to="/contact" className="btn-secondary">
            Contact Me
          </NavLink>
        </div>
      </div>
      <div className="w-1/2"></div>
    </section>
  );
};

export default Hero;
