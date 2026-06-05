import { Link } from "react-router";

const LogoContainer = () => {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-500 flex items-center justify-center shadow-md">
        <span className="text-white font-extrabold text-lg">
          IQ
        </span>
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
          InterviewIQ
        </span>

        <span className="text-[11px] text-gray-500 font-medium">
          AI Mock Interview Platform
        </span>
      </div>
    </Link>
  );
};

export default LogoContainer;