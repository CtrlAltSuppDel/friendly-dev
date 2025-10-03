import { Link } from "react-router";

const AboutPreview = () => {
  return (
    <section className="my-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-mydark md:rounded-full">
      <img
        src="/images/lost.jpg"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
      />
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-white mb-2">👋 About Me</h2>
        <p className="text-gray-200 mb-4 max-w 4xl">
          I'm Daniel — a self-taught developer and educator passionate about
          building friendly digital experiences and helping others grow into
          confident modern devs.
        </p>
        <Link
          to="/about"
          className="inline-block text-blue-400 hover:underline text-sm"
        >
          Learn More About Me
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
