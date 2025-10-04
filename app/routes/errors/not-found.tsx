import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="text-center">
        <span className="text-3xl font-bold text-accent">404</span>
        <p>This page does not exist !</p>
        <Link to="/" className="text-accent">
          Go back to home page
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
