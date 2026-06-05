import Containers from "@/components/Containers";
import { Users, Award, HeartHandshake, Lightbulb } from "lucide-react";

const values = [
  {
    icon: <Award className="w-8 h-8 text-teal-500" />,
    title: "Excellence",
    desc: "We strive for the highest standards in everything we build.",
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-teal-500" />,
    title: "Empathy",
    desc: "We care deeply about our users and their success.",
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-teal-500" />,
    title: "Innovation",
    desc: "We use AI and modern technology to solve real interview challenges.",
  },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-teal-50 to-gray-100 py-16">
      <Containers>
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl font-extrabold text-teal-700 mb-6">
              About InterviewIQ
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              InterviewIQ is an AI-powered interview preparation platform
              designed to help students, graduates, and professionals build
              confidence and improve their interview performance through
              personalized mock interviews and intelligent feedback.
            </p>

            <div className="flex items-center gap-4 mt-8">
              <Users className="w-8 h-8 text-teal-500" />
              <span className="font-semibold text-teal-700">
                Empowering job seekers with AI-driven interview preparation
              </span>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <img
              src="/assets/img/hero.jpg"
              alt="Interview Preparation"
              className="w-full max-w-md rounded-2xl shadow-xl border-4 border-teal-100"
            />
          </div>
        </section>

        {/* Mission Section */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-teal-700 mb-8">
            Our Mission
          </h2>

          <p className="text-center text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Our mission is to make interview preparation smarter, more
            accessible, and more effective through artificial intelligence. We
            aim to help candidates practice real-world interview scenarios,
            receive actionable feedback, and continuously improve their
            communication and technical skills.
          </p>
        </section>

        {/* Values */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-teal-700 mb-12">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="flex justify-center mb-4">{value.icon}</div>

                <h3 className="text-xl font-bold text-teal-700 mb-3">
                  {value.title}
                </h3>

                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section>
          <h2 className="text-3xl md:text-5xl font-bold text-center text-teal-700 mb-12">
            Why Choose InterviewIQ?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-bold text-xl text-teal-700 mb-3">
                AI Generated Questions
              </h3>
              <p className="text-muted-foreground">
                Get interview questions tailored to your role, experience, and
                technology stack.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-bold text-xl text-teal-700 mb-3">
                Instant Feedback
              </h3>
              <p className="text-muted-foreground">
                Receive detailed performance analysis and suggestions to improve
                your answers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-bold text-xl text-teal-700 mb-3">
                Practice Anytime
              </h3>
              <p className="text-muted-foreground">
                Prepare for interviews anytime with realistic AI-powered mock
                interview sessions.
              </p>
            </div>
          </div>
        </section>
      </Containers>
    </div>
  );
};

export default AboutPage;