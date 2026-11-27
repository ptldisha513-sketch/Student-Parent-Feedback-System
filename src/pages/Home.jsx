import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  MessageSquareText,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  LockKeyhole,
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl text-white">
              <GraduationCap size={28} />
            </div>

            <div>
              <h1 className="text-lg md:text-xl font-bold text-blue-900">
                Online Feedback
              </h1>
              <p className="text-xs text-slate-500">
                Student & Parents Portal
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>

          <Link
            to="/StudentLogin"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </Link>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-sky-600"
      >
        <div className="absolute w-80 h-80 bg-sky-400 opacity-20 rounded-full blur-3xl -top-20 -right-10"></div>
        <div className="absolute w-72 h-72 bg-blue-300 opacity-20 rounded-full blur-3xl -bottom-32 -left-10"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          <div className="text-white">
            <span className="inline-block bg-white/15 border border-white/20 px-4 py-2 rounded-full text-sm mb-6">
              Student & Parents Feedback System
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Your Feedback,
              <span className="text-sky-300"> Our Improvement.</span>
            </h1>

            <p className="mt-6 text-blue-100 text-lg leading-relaxed max-w-xl">
              Share your valuable feedback and help us improve the
              quality of education, campus facilities and overall
              college experience.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                to="/StudentLogin"
                className="flex items-center gap-2 bg-white text-blue-800 px-6 py-3.5 rounded-xl font-bold hover:bg-sky-100 transition shadow-lg"
              >
                Student Login
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/ParentsLogin"
                className="flex items-center gap-2 border border-white/60 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-white/10 transition"
              >
                Parents Login
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/AdminLogin"
                className="flex items-center gap-2 bg-sky-300 text-blue-950 px-6 py-3.5 rounded-xl font-bold hover:bg-sky-200 transition shadow-lg"
              >
                <LockKeyhole size={19} />
                Admin Login
                <ArrowRight size={19} />
              </Link>

            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10 max-w-md w-full shadow-2xl">

              <div className="bg-white rounded-2xl p-7 shadow-xl">
                <div className="flex justify-between items-center mb-8">
                  <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                    <MessageSquareText size={30} />
                  </div>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-2 rounded-full">
                    Your Voice Matters
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-slate-800">
                  Share Your Feedback
                </h2>

                <p className="text-slate-500 mt-3 leading-relaxed">
                  Every opinion helps create a better learning
                  environment for everyone.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="flex items-center gap-3 text-slate-600">
                    <ShieldCheck className="text-blue-600" />
                    <span className="text-sm">Secure Feedback Process</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-600">
                    <BookOpen className="text-blue-600" />
                    <span className="text-sm">Better Learning Experience</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-600">
                    <Users className="text-blue-600" />
                    <span className="text-sm">Student & Parent Participation</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            About Our System
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            A Better Way to Share Your Feedback
          </h2>

          <p className="text-slate-600 mt-5 leading-8">
            Our Online Feedback System provides a simple platform
            for students and parents to share their opinions about
            the college. The collected feedback helps the college
            understand expectations and improve its educational
            environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition">
            <div className="bg-blue-100 text-blue-700 w-14 h-14 flex items-center justify-center rounded-xl">
              <GraduationCap size={30} />
            </div>

            <h3 className="text-xl font-bold mt-5">For Students</h3>

            <p className="text-slate-500 mt-3 leading-7">
              Students can log in and share their feedback about
              teaching quality, college campus and facilities.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition">
            <div className="bg-sky-100 text-sky-700 w-14 h-14 flex items-center justify-center rounded-xl">
              <Users size={30} />
            </div>

            <h3 className="text-xl font-bold mt-5">For Parents</h3>

            <p className="text-slate-500 mt-3 leading-7">
              Parents can share their valuable opinions about
              the college and their child's learning environment.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-6 py-10">

          <div className="flex flex-col md:flex-row justify-between gap-8">

            <div>
              <h2 className="text-xl font-bold">
                Online Feedback System
              </h2>
              <p className="text-slate-400 mt-3 max-w-md leading-7">
                A platform for students and parents to share
                their valuable feedback and support continuous
                college improvement.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Quick Links</h3>
              <div className="flex flex-col gap-3 mt-4 text-slate-400">
                <Link to="/" className="hover:text-white">Home</Link>
                <Link to="/StudentLogin" className="hover:text-white">
                  Student Login
                </Link>
                <Link to="/ParentsLogin" className="hover:text-white">
                  Parents Login
                </Link>
                <Link to="/AdminLogin" className="hover:text-white">
                  Admin Login
                </Link>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-8 pt-6 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} Online Feedback System.
            All Rights Reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Home;