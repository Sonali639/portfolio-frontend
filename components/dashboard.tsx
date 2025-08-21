'use client'


import AddExperienceModal from "@/app/experience/modal";
import AddProjectModal from "@/app/projects/modal";
import { Settings, User, Briefcase, FolderOpen, BarChart3, Edit3 } from "lucide-react";
import { useEffect, useState } from "react";
import UploadResumeModal from "./uploadResumeModal";
import AddSkillModal from "./addSkillModal";
import { getExperience, getProjects } from "@/service/api";
 function AdminPortfolioNav() {
 

  const [projectCount, setProjectCount] = useState(0)
const [ExperiencesCount, setExperiencesCount] = useState(0)
  useEffect(()=>{
       getProjects().then((data)=>{
              console.log(data,"data") 
              setProjectCount(data?.length)
          })
                getExperience().then((res) => {
                  setExperiencesCount(res?.length); 
                });
  },[])
 const navItems = [
    {
      title: "Projects",
      icon: FolderOpen,
      count: projectCount,
      link:"/projects",
      color: "from-blue-500 to-blue-600",
      description: "Manage portfolio projects"
    },
    {
      title: "About",
      icon: User,
      count: 1,
      link:"/about",
      color: "from-emerald-500 to-emerald-600",
      description: "Edit personal information"
    },
    {
      title: "Experience",
      icon: Briefcase,
      count: ExperiencesCount,
      link:"/experience",
      color: "from-purple-500 to-purple-600",
      description: "Update work history"
    }
  ];
  const [addSkill, setAddSkill] = useState(false)

  const [addProjectModal, setAddProjectModal] = useState(false);

  const [addExperienceModal, setAddExperienceModal] = useState(false);

  const [uploadResume, setUploadResume] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Portfolio Admin</h1>
              <p className="text-slate-400">Manage your portfolio content</p>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {navItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <a href={item.link} key={index}>
              <div
                key={index}
                className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-700/50 transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* Background gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${item.color} text-white shadow-lg`}>
                        {item.count}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center text-indigo-400 text-sm font-medium group-hover:text-indigo-300 transition-colors duration-300">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Manage
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      →
                    </div>
                  </div>
                </div>

                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-indigo-500/20 transition-colors duration-300"></div>
              </div>
              </a>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
  { label: "Add Project", action: "New" },
  { label: "Add Skills", action: "Skill" },
  { label: "Upload Resume", action: "Upload" },
  { label: "Add Experience", action: "Experience" }
].map((action, index) => (
  <button
    key={index}
    onClick={() => {
      if (action.label === "Add Project") {
        setAddProjectModal(true);
      }
      if (action.label === "Add Experience") {
        setAddExperienceModal(true);
      }
      if(action.label === "Upload Resume"){
        setUploadResume(true)
      }
      if(action.label === "Add Skills"){
        setAddSkill(true)
      }
    }}
    className="flex flex-col items-center justify-center p-4 bg-slate-700/30 hover:bg-slate-600/40 rounded-xl border border-slate-600/30 hover:border-indigo-500/30 transition-all duration-300 group"
  >
    <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
      <span className="text-white text-xs font-bold">{action.action}</span>
    </div>
    <span className="text-slate-300 text-sm font-medium">{action.label}</span>
  </button>
))}

    </div>
        </div>
      </div>

      {addSkill && <AddSkillModal isOpen={addSkill} onClose={()=> setAddSkill(false)}/>}

      {uploadResume && <UploadResumeModal isOpen={uploadResume} onClose={()=> setUploadResume(false)}/>}

      {addProjectModal && <AddProjectModal isOpen={addProjectModal} onClose={() => setAddProjectModal(false)} editId={null} />}

      {addExperienceModal && <AddExperienceModal isOpen={addExperienceModal} onClose={() => setAddExperienceModal(false)} />}
    </div>
  );
}

export default AdminPortfolioNav;