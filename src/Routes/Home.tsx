import Containers from "@/components/Containers";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, ShieldCheck, Brain, Users, BarChart } from "lucide-react";
import { Link } from "react-router";

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-teal-500" />,
    title: "Secure & Private",
    desc: "Your data is protected and never shared. Practice interviews with peace of mind.",
  },
  {
    icon: <Brain className="w-8 h-8 text-teal-500" />,
    title: "AI-Powered Insights",
    desc: "Get instant feedback and personalized tips to improve your interview skills.",
  },
  {
    icon: <Users className="w-8 h-8 text-teal-500" />,
    title: "Real-World Scenarios",
    desc: "Practice with questions tailored to your role and experience level.",
  },
  {
    icon: <BarChart className="w-8 h-8 text-teal-500" />,
    title: "Progress Tracking",
    desc: "Monitor your growth and see how you improve over time.",
  },
];

const HomePage = () => {
  return (
    <div className="flex flex-col w-full pb-24 bg-gradient-to-br from-white via-teal-50 to-gray-100 min-h-screen">
      {/* Animated SVG background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Place your SVG or animated background here */}
      </div>
      <Containers>
        {/* Hero Section */}
       <section className="my-12 flex flex-col md:flex-row items-center gap-12 relative z-10">
  <div className="flex-1 space-y-8">
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-700 font-medium">
      <Sparkles className="w-4 h-4" />
      AI-Powered Career Growth
    </div>

    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
      <span className="text-teal-600">InterviewIQ</span>
      <br />
      <span className="text-gray-800">Master Your</span>
      <br />
      <span className="bg-gradient-to-r from-teal-500 to-green-700 bg-clip-text text-transparent">
        Dream Interview
      </span>
    </h1>

    <p className="text-lg text-gray-600 max-w-2xl">
      Practice AI-generated mock interviews, receive instant feedback,
      improve communication skills, and build confidence before your
      next technical interview.
    </p>

    <div className="flex flex-wrap gap-4">
      <Link to="/generate">
        <Button
          size="lg"
          className="bg-gradient-to-r from-teal-600 to-green-500 hover:scale-105 transition-all duration-300 text-white shadow-lg"
        >
          Start Interview
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </Link>

      <Button
        size="lg"
        variant="outline"
        className="border-teal-500 text-teal-600"
      >
        Learn More
      </Button>
    </div>

    <div className="grid grid-cols-3 gap-6 pt-4">
      <div>
        <h3 className="text-3xl font-bold text-teal-600">500+</h3>
        <p className="text-sm text-gray-500">Interview Questions</p>
      </div>

      <div>
        <h3 className="text-3xl font-bold text-teal-600">24/7</h3>
        <p className="text-sm text-gray-500">AI Assistance</p>
      </div>

      <div>
        <h3 className="text-3xl font-bold text-teal-600">95%</h3>
        <p className="text-sm text-gray-500">User Satisfaction</p>
      </div>
    </div>
  </div>

  <div className="flex-1 relative">
    <img
      src="assets/img/hero.jpg"
      alt="AI Interview"
      className="w-full h-[500px] object-cover rounded-3xl shadow-2xl border border-teal-100"
    />

    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-md">
      <span className="font-semibold text-teal-600">
        AI Interview Assistant
      </span>
    </div>

    <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl w-72">
      <h3 className="font-bold text-xl mb-2">
        Personalized Feedback
      </h3>

      <p className="text-sm text-gray-500 mb-4">
        Get AI-powered evaluation, strengths, weaknesses,
        and actionable improvement tips instantly.
      </p>

      <Link to="/generate">
        <Button className="w-full">
          Try Now
        </Button>
      </Link>
    </div>
  </div>
</section>
      </Containers>

      {/* Marquee Section */}
      <div className="w-full my-12">
       
      </div>

      {/* Features Section */}
      <Containers className="py-12 space-y-12">
        <h2 className="text-2xl md:text-4xl font-bold text-center text-teal-700 mb-8 animate-fade-in">
          Unleash your potential with personalized AI insights and targeted interview practice.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="col-span-1 md:col-span-3 flex items-center justify-center">
            <img
              src="/assets/img/office.jpg"
              alt="Office"
              className="w-full max-h-96 rounded-xl object-cover shadow-lg border-2 border-teal-100 animate-fade-in"
            />
          </div>
          <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center text-center gap-8 bg-white/80 rounded-xl shadow-lg p-8">
            <p className="text-lg text-muted-foreground animate-fade-in">
              Transform the way you prepare, gain confidence, and boost your chances of landing your dream job. Let AI be your edge in today's competitive job market.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center p-4 rounded-lg bg-teal-50 hover:bg-teal-100 transition-colors shadow group"
                >
                  {feature.icon}
                  <h3 className="mt-2 font-semibold text-teal-700">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{feature.desc}</p>
                </div>
              ))}
            </div>
            <Link to="/generate" className="w-full">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-teal-600 to-teal-400 hover:scale-105 transition-transform duration-200 text-white rounded-xl shadow"
              >
                Generate <Sparkles className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </Containers>
    </div>
  );
};

export default HomePage;
