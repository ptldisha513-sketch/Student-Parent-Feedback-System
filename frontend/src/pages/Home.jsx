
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
  Star,
  Building2,
  CheckCircle2,
  Sparkles,
  MapPin,
  Mail,
  Clock,
  Library,
  Monitor,
  School,
  Headphones,
  FlaskConical,
  Trophy,
  BedDouble,
  Utensils,
  Presentation,
  HeartPulse,
  Trees,
} from "lucide-react";

function Home() {
  const facilities = [
    {
      icon: <School size={23} />,
      title: "Smart Classrooms",
      description: "Modern smart learning environment",
    },
    {
      icon: <Library size={23} />,
      title: "Well-Equipped Library",
      description: "Books and learning resources",
    },
    {
      icon: <Monitor size={23} />,
      title: "Computer Lab",
      description: "Advanced computer learning",
    },
    {
      icon: <FlaskConical size={23} />,
      title: "Science Laboratories",
      description: "Practical science experiments",
    },
    {
      icon: <Trophy size={23} />,
      title: "Sports Facilities",
      description: "Sports and physical activities",
    },
    {
      icon: <BedDouble size={23} />,
      title: "Hostel Facility",
      description: "Student accommodation",
    },
    {
      icon: <Utensils size={23} />,
      title: "Cafeteria",
      description: "Food and refreshments",
    },
    {
      icon: <Presentation size={23} />,
      title: "Auditorium",
      description: "Events and presentations",
    },
    {
      icon: <HeartPulse size={23} />,
      title: "Medical Room",
      description: "Basic medical assistance",
    },
    {
      icon: <Trees size={23} />,
      title: "Green Campus",
      description: "Green and clean environment",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#0b192e] text-white shadow-xl border-b border-[#d4af37]/40">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/spark-logo.jpeg"
              alt="SPARK College Logo"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-lg md:text-xl font-extrabold tracking-wide">
                SPARK COLLEGE
              </h1>
              <p className="text-[#d4af37] text-[10px] md:text-xs tracking-[3px] font-semibold">
                LEARN • GROW • EXCEL
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-200">
            <a href="#home" className="hover:text-[#d4af37] transition">Home</a>
            <a href="#about" className="hover:text-[#d4af37] transition">About</a>
            <a href="#services" className="hover:text-[#d4af37] transition">Services</a>
            <a href="#contact" className="hover:text-[#d4af37] transition">Contact</a>
          </div>

          <Link
            to="/StudentLogin"
            className="inline-flex items-center bg-[#d4af37] text-[#102746] px-5 py-2.5 rounded-lg font-bold hover:bg-[#e8c95d] transition shadow-md"
          >
            Login <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#09172b] via-[#102746] to-[#183b62]"
      >
        <div className="absolute w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl -top-32 -right-20" />
        <div className="absolute w-80 h-80 bg-blue-300/10 rounded-full blur-3xl -bottom-40 -left-20" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-14 items-center">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-[#d4af37]/50 text-[#f5df9b] px-4 py-2 rounded-full text-sm mb-7">
              <Sparkles size={16} />
              Student & Parents Feedback Portal
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Your Voice,
              <span className="block text-[#e5c45c]">
                Our Improvement.
              </span>
            </h1>

            <div className="w-24 h-1 bg-[#d4af37] mt-6 rounded-full" />

            <p className="mt-7 text-slate-300 text-base md:text-lg leading-8 max-w-xl">
              Your valuable feedback helps us improve teaching quality,
              campus facilities and the overall learning experience.
              Together, let's build a better educational environment.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/StudentLogin"
                className="inline-flex items-center gap-2 bg-[#d4af37] text-[#102746] px-6 py-3.5 rounded-xl font-bold hover:bg-[#edcf68] transition shadow-lg"
              >
                <GraduationCap size={20} />
                Student Login
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/ParentsLogin"
                className="inline-flex items-center gap-2 border-2 border-white/70 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-white/10 hover:border-[#d4af37] transition"
              >
                <Users size={20} />
                Parents Login
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-5">
              <Link
                to="/AdminLogin"
                className="inline-flex items-center gap-2 text-[#e5c45c] hover:text-white font-semibold transition"
              >
                <LockKeyhole size={17} />
                Admin Portal
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* HERO INFORMATION CARD */}
          <div className="flex justify-center">
            <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-4 md:p-6 shadow-2xl">
              <div className="bg-white rounded-2xl p-7 md:p-8">
                <div className="flex justify-between items-center mb-7">
                  <div className="bg-[#102746] text-[#d4af37] p-4 rounded-2xl">
                    <MessageSquareText size={32} />
                  </div>

                  <span className="text-xs font-bold text-[#102746] bg-[#f8f1d9] px-3 py-2 rounded-full">
                    Your Voice Matters
                  </span>
                </div>

                <p className="text-[#a9821d] font-bold text-sm tracking-widest uppercase">
                  SPARK Feedback Portal
                </p>

                <h2 className="text-2xl md:text-3xl font-extrabold text-[#102746] mt-3">
                  Share Your Feedback
                </h2>

                <p className="text-slate-500 mt-3 leading-7">
                  Every opinion matters. Help us understand your experience
                  and make continuous improvements.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#f8f1d9] text-[#102746] p-3 rounded-xl">
                      <ShieldCheck size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#102746]">Secure Process</h3>
                      <p className="text-xs text-slate-500">Organized feedback submission</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="bg-[#f8f1d9] text-[#102746] p-3 rounded-xl">
                      <BookOpen size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#102746]">Better Education</h3>
                      <p className="text-xs text-slate-500">Improve the learning experience</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="bg-[#f8f1d9] text-[#102746] p-3 rounded-xl">
                      <Users size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#102746]">Community Voice</h3>
                      <p className="text-xs text-slate-500">Students and parents participation</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-5 flex items-center gap-2 text-sm text-[#102746] font-semibold">
                  <Star size={17} className="text-[#c5a04a]" />
                  Learn • Grow • Excel
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLEGE CAMPUS IMAGE */}
      <section className="w-full py-8">
        <img
          src="/Spark-College-campus.jpeg"
          alt="SPARK College Campus"
          className="block w-full h-auto"
        />
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#b38b22] font-bold uppercase tracking-[3px] text-sm">
            About Our System
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#102746] mt-4">
            A Better Way to Share Your Feedback
          </h2>

          <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-5 rounded-full" />

          <p className="text-slate-600 mt-6 leading-8">
            SPARK College Feedback Management System provides a common
            platform for students and parents to share their opinions.
            Their feedback helps the college understand expectations
            and improve its educational environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7 mt-14">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <div className="bg-[#102746] text-[#d4af37] w-16 h-16 flex items-center justify-center rounded-2xl">
              <GraduationCap size={34} />
            </div>

            <h3 className="text-2xl font-bold text-[#102746] mt-6">
              For Students 🎓
            </h3>

            <p className="text-slate-500 mt-4 leading-7">
              Students can share their experience about teaching quality,
              teachers, campus environment, library, computer labs,
              classrooms and extracurricular activities.
            </p>

            <Link to="/StudentLogin" className="inline-flex items-center gap-2 mt-6 text-[#8a6815] font-bold hover:text-[#102746] transition">
              Student Portal <ArrowRight size={18} />
            </Link>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <div className="bg-[#102746] text-[#d4af37] w-16 h-16 flex items-center justify-center rounded-2xl">
              <Users size={34} />
            </div>

            <h3 className="text-2xl font-bold text-[#102746] mt-6">
              For Parents 👨‍👩‍👧
            </h3>

            <p className="text-slate-500 mt-4 leading-7">
              Parents can share their valuable opinions about the
              college, their child's educational experience and
              overall learning environment.
            </p>

            <Link to="/ParentsLogin" className="inline-flex items-center gap-2 mt-6 text-[#8a6815] font-bold hover:text-[#102746] transition">
              Parents Portal <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* COLLEGE FACILITIES IMAGE */}
      <section className="w-full py-8">
        <img
          src="/College-Facilities.jpeg"
          alt="SPARK College Facilities"
          className="block w-full h-auto"
        />
      </section>

      {/* FEATURES SECTION */}
      <section id="services" className="bg-[#f1f5f9] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#b38b22] font-bold uppercase tracking-[3px] text-sm">
              Our Features
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#102746] mt-4">
              Designed for Better Feedback
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <MessageSquareText size={28} />,
                title: "Easy Feedback",
                description: "Simple feedback forms for students and parents."
              },
              {
                icon: <ShieldCheck size={28} />,
                title: "Protected Access",
                description: "Separate portals for students, parents and admins."
              },
              {
                icon: <Building2 size={28} />,
                title: "College Improvement",
                description: "Feedback about facilities and learning environment."
              },
              {
                icon: <CheckCircle2 size={28} />,
                title: "Feedback Tracking",
                description: "View previously submitted feedback records."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#d4af37] hover:shadow-lg transition">
                <div className="bg-[#102746] text-[#d4af37] w-14 h-14 rounded-xl flex items-center justify-center">
                  {feature.icon}
                </div>

                <h3 className="font-bold text-[#102746] text-lg mt-5">
                  {feature.title}
                </h3>

                <p className="text-slate-500 text-sm leading-7 mt-3">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / COLLEGE DETAILS */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#a9821d] font-bold uppercase tracking-[3px] text-sm">
              Get In Touch
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#102746] mt-4">
              Contact Us
            </h2>

            <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-5 rounded-full" />

            <p className="text-slate-500 mt-5 max-w-2xl mx-auto leading-7">
              Find college information, facilities and support details
              at SPARK College.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-7">

            {/* COLLEGE INFORMATION */}
            <div className="lg:col-span-2 bg-[#102746] text-white rounded-3xl p-8 md:p-10 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <img
                  src="/spark-logo.jpeg"
                  alt="SPARK College Logo"
                  className="w-16 h-16 object-contain bg-white rounded-xl p-1"
                />
                <div>
                  <h3 className="text-2xl font-extrabold">
                    SPARK COLLEGE
                  </h3>
                  <p className="text-[#e5c45c] text-xs tracking-[3px] font-semibold mt-1">
                    LEARN • GROW • EXCEL
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="bg-[#d4af37]/15 text-[#e5c45c] p-3 rounded-xl">
                    <MapPin size={23} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">College Address</h4>
                    <p className="text-slate-300 mt-2 leading-7">
                      SPARK Education Campus, College Road,
                      Anand – 388001, Gujarat
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-[#d4af37]/15 text-[#e5c45c] p-3 rounded-xl">
                    <Mail size={23} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Address</h4>
                    <p className="text-slate-300 mt-2 break-all">
                      sparkcollege.demo@gmail.com
                    </p>
                    <p className="text-slate-400 text-xs mt-1">
                      Suggested demo email address
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-[#d4af37]/15 text-[#e5c45c] p-3 rounded-xl">
                    <Clock size={23} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Working Hours</h4>
                    <p className="text-slate-300 mt-2">
                      Monday – Saturday
                    </p>
                    <p className="text-slate-300">
                      9:00 AM – 5:00 PM
                    </p>
                    <p className="text-slate-400 text-xs mt-1">
                      Demo timings
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* COLLEGE FACILITIES */}
            <div className="bg-[#f8fafc] border border-slate-200 rounded-3xl p-8 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#102746] mb-7">
                College Facilities
              </h3>

              <div className="space-y-6">
                {facilities.map((facility, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="bg-[#102746] text-[#d4af37] p-3 rounded-xl shrink-0">
                      {facility.icon}
                    </div>

                    <div>
                      <h4 className="font-bold text-[#102746]">
                        {facility.title}
                      </h4>
                      <p className="text-sm text-slate-500">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="mt-8 bg-[#f8fafc] border border-slate-200 rounded-2xl p-7">
            <h3 className="text-lg font-extrabold text-[#102746] mb-5">
              Quick Links
            </h3>

            <div className="flex flex-wrap gap-4">
              <Link to="/" className="text-[#8a6815] font-semibold hover:text-[#102746] transition">Home</Link>
              <Link to="/StudentLogin" className="text-[#8a6815] font-semibold hover:text-[#102746] transition">Student Login</Link>
              <Link to="/ParentsLogin" className="text-[#8a6815] font-semibold hover:text-[#102746] transition">Parents Login</Link>
              <Link to="/AdminLogin" className="text-[#8a6815] font-semibold hover:text-[#102746] transition">Admin Login</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#09172b] text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-5">
            <div className="flex items-center gap-3">
              <img
                src="/spark-logo.jpeg"
                alt="SPARK College Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h2 className="text-xl font-extrabold">SPARK COLLEGE</h2>
                <p className="text-[#d4af37] text-xs tracking-[3px]">
                  LEARN • GROW • EXCEL
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-sm text-center">
              A student and parent feedback platform dedicated to
              continuous educational improvement.
            </p>
          </div>

          <div className="border-t border-white/10 mt-8 pt-6 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} SPARK College. All Rights Reserved.
            <p className="text-[#d4af37] mt-2">
              Learn • Grow • Excel
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
