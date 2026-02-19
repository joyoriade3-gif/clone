import React from "react";
import { Code, Cloud, Palette } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminDashbord = () => {

  const navigate = useNavigate();

  const tracks = [
    {
      title: "Frontend Web Development",
      students: "142 Active Students",
      icon: Code,
      path: "/students/frontend", 
    },
    {
      title: "Backend & Cloud Engineering",
      students: "89 Active Students",
      icon: Cloud,
      path: "/students/Backend", 
    },
    {
      title: "Digiral Marketing",
      students: "89 Active Students",
      icon: Cloud,
      path: "/students/Digiral Marketing", 
    },
    {
      title: "UI/UX Product Design",
      students: "64 Active Students",
      icon: Palette,
      path: "/students/UI/UX", 
    },
    {
      title: "Frontend Web Development",
      students: "142 Active Students",
      icon: Code,
      path: "/students/frontend", 
    },
    {
      title: "Backend & Cloud Engineering",
      students: "89 Active Students",
      icon: Cloud,
      path: "/students/Backend", 
    },
    {
      title: "Digiral Marketing",
      students: "89 Active Students",
      icon: Cloud,
      path: "/students/Digiral Marketing", 
    },
    {
      title: "UI/UX Product Design",
      students: "64 Active Students",
      icon: Palette,
      path: "/students/UI/UX", 
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 flex items-center justify-center px-6 py-16">
      
      <div className="w-full max-w-6xl">
        
        {/* Title */}
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-14">
          Select a Program Track
        </h2>

        {/* Grid - 6 Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          
          {tracks.map((track, index) => {
            const Icon = track.icon;

            return (
              <div
                key={index}
                onClick={() => navigate(track.path)}
                className="lg:col-span-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
              >
                
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {track.title}
                </h3>

                {/* Students */}
                <p className="text-sm text-slate-500 mb-6">
                  {track.students}
                </p>

                {/* Button */}
                <div className="w-full">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-medium py-3 rounded-xl text-center shadow-md group-hover:shadow-lg transition">
                    View Students
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}


export default AdminDashbord