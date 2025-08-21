
'use client'



import { useEffect, useState } from "react";
import { 
  User, 
  Save, 
  Plus, 
  Trash2, 
  Upload, 
  FileText, 
  Clock, 
  FolderOpen,
  Star,
  Edit3,
  Award,
  Briefcase
} from "lucide-react";
import { addProject, getAbout, updateAbout } from "@/service/api";
import AdminLogin from "../../components/login";
import CircularLoader from "@/components/loading";

interface AboutData {
    title: string[];
    description: string;
    resume: string;
    totalExperience: string;
    totalProjects: string;
    skills: { name: string; image: string }[];
}

export default function AdminAboutPage() {
  const [token,setToken]= useState<string | null>(null)
  // Resume file upload handler
  const handleResumeFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      // TODO: Replace this with actual upload logic to your backend or storage
      // For now, just use the file name as a placeholder
      setAboutDataApi((prev: any) => ({ ...prev, resume: file.name }));
    }
  };
  const [loginModal, setLoginModal] = useState(false);
  // Sample data based on your schema
  const [aboutDataApi, setAboutDataApi] = useState<AboutData>({
    title: [],
    description: "",
    resume: "",
    totalExperience: "",
    totalProjects: "",
    skills: []
  })
useEffect(()=>{
 const T = localStorage.getItem("token");
 setToken(T)
})
 
const [showLoader, setShowLoader] = useState(true);
   

  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSkill, setNewSkill] = useState({ name: "", image: "" });

  const handleSave = () => { 
    setIsEditing(false);
    // Add API call here
    updateAbout({
        title: aboutDataApi?.title,
        description: aboutDataApi?.description,
        resume: aboutDataApi?.resume,
        totalExperience: aboutDataApi?.totalExperience,
        totalProjects: aboutDataApi?.totalProjects,
        skills: aboutDataApi?.skills
      })
    
  };

  useEffect(()=>{
    getAbout().then((data)=>{
        setAboutDataApi(data)
        setShowLoader(false)
    //   setAboutData(data);
    })
  },[])

 

  
console.log(aboutDataApi)
  if(!aboutDataApi){
    return <div>Loading...</div>
  }

//   {
//     title: ["Full Stack Developer", "UI/UX Designer", "Problem Solver"],
//     description: "I'm a passionate full-stack developer with 5+ years of experience creating digital solutions that make a difference. I specialize in modern web technologies and love turning complex problems into simple, beautiful designs.",
//     resume: "https://example.com/resume.pdf",
//     totalExperience: "5+ Years",
//     totalProjects: "50+",
//     skills: [
//       { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", name: "React" },
//       { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", name: "Node.js" },
//       { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", name: "JavaScript" },
//       { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", name: "TypeScript" },
//       { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", name: "MongoDB" },
//       { image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", name: "Express" }
//     ]
//   }

  const addTitle = () => {
    if (newTitle.trim()) {
      setAboutDataApi({
        ...aboutDataApi,
        title: [...aboutDataApi.title, newTitle.trim()]
      });
      setNewTitle("");
    }
  };

  const removeTitle = (index:number) => {
    setAboutDataApi({
      ...aboutDataApi,
      title: aboutDataApi.title.filter((_, i) => i !== index)
    });
  };

  const addSkill = () => {
    if (newSkill.name.trim() && newSkill.image.trim()) {
      setAboutDataApi({
        ...aboutDataApi,
        skills: [...aboutDataApi.skills, { ...newSkill }]
      });
      //   updateAbout({ 
      //   skills: aboutDataApi?.skills
      // })
      setNewSkill({ name: "", image: "" });
    }
     
  };

  const removeSkill = (index:number) => {
    setAboutDataApi({
      ...aboutDataApi,
      skills: aboutDataApi.skills.filter((_, i) => i !== index)
    });
  };

  const updateSkill = (index:number, field: 'name' | 'image', value:string) => {
    const updatedSkills = [...aboutDataApi.skills];
    updatedSkills[index][field] = value;
    setAboutDataApi({
      ...aboutDataApi,
      skills: updatedSkills
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        {showLoader && <CircularLoader/>}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">About Management</h1>
                <p className="text-slate-400">Manage your personal information and skills</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() =>
                  
                  {
                    if(!token){
                      return setLoginModal(true)
                    }
                      
                    setIsEditing(!isEditing)
                  }}
                className="flex items-center hover:cursor-pointer gap-2 px-6 py-3 bg-slate-700/50 text-white rounded-xl hover:bg-slate-600/50 transition-all duration-300 border border-slate-600/50"
              >
                <Edit3 className="w-4 h-4" />
                {isEditing ? "View Mode" : "Edit Mode"}
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Titles Section */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-semibold text-white">Professional Titles</h2>
              </div>
              
              <div className="space-y-4">
                {aboutDataApi?.title?.map((title, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
                    {isEditing ? (
                      <>
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => {
                            const updatedTitles = [...aboutDataApi.title];
                            updatedTitles[index] = e.target.value;
                            setAboutDataApi({ ...aboutDataApi, title: updatedTitles });
                          }}
                          className="flex-1 px-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        />
                        <button
                          onClick={() => removeTitle(index)}
                          className="w-8 h-8 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg flex items-center justify-center transition-all duration-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <span className="text-white font-medium">{title}</span>
                    )}
                  </div>
                ))}
                
                {isEditing && (
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Add new title..."
                      className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />
                    <button
                      onClick={addTitle}
                      className="px-4 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg transition-all duration-300"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Description Section */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-semibold text-white">Description</h2>
              </div>
              
              {isEditing ? (
                <textarea
                  value={aboutDataApi.description}
                  onChange={(e) => setAboutDataApi({ ...aboutDataApi, description: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
                  placeholder="Enter your description..."
                />
              ) : (
                <p className="text-slate-300 leading-relaxed">{aboutDataApi.description}</p>
              )}
            </div>

            {/* Skills Section */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Star className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-semibold text-white">Skills</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                {aboutDataApi?.skills?.map((skill, index) => (
                  <div key={index} className="relative group">
                    <div className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 hover:border-emerald-500/30 transition-all duration-300">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden p-1">
                          <img 
                            src={skill.image} 
                            alt={skill.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        {isEditing ? (
                          <input
                            type="text"
                            value={skill.name}
                            onChange={(e) => updateSkill(index, 'name', e.target.value)}
                            className="w-full px-2 py-1 bg-slate-800/50 border border-slate-600/50 rounded text-sm text-white text-center focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                          />
                        ) : (
                          <span className="text-sm font-medium text-white text-center">{skill.name}</span>
                        )}
                      </div>
                      
                      {isEditing && (
                        <button
                          onClick={() => removeSkill(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {isEditing && (
                <div className="border-t border-slate-700/50 pt-6">
                  <h3 className="text-lg font-medium text-white mb-4">Add New Skill</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={newSkill.name}
                      onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                      placeholder="Skill name..."
                      className="px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />
                    <input
                      type="text"
                      value={newSkill.image}
                      onChange={(e) => setNewSkill({ ...newSkill, image: e.target.value })}
                      placeholder="Image URL..."
                      className="px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />
                  </div>
                  <button
                    onClick={addSkill}
                    className="mt-4 flex items-center gap-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg transition-all duration-300"
                  >
                    <Plus className="w-4 h-4" />
                    Add Skill
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Statistics</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="text-slate-400 text-sm">Experience</span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={aboutDataApi?.totalExperience}
                        onChange={(e) => setAboutDataApi({ ...aboutDataApi, totalExperience: e.target.value })}
                        className="block w-full mt-1 px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                      />
                    ) : (
                      <p className="text-white font-semibold">{aboutDataApi?.totalExperience}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <FolderOpen className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="text-slate-400 text-sm">Projects</span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={aboutDataApi?.totalProjects}
                        onChange={(e) => setAboutDataApi({ ...aboutDataApi, totalProjects: e.target.value })}
                        className="block w-full mt-1 px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                      />
                    ) : (
                      <p className="text-white font-semibold">{aboutDataApi?.totalProjects}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Resume */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-lg font-semibold text-white">Resume</h3>
              </div>
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={aboutDataApi?.resume}
                    onChange={(e) => setAboutDataApi({ ...aboutDataApi, resume: e.target.value })}
                    placeholder="Resume URL..."
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    id="resume-upload"
                    style={{ display: 'none' }}
                    onChange={handleResumeFileChange}
                  />
                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg border-2 border-dashed border-slate-600/50 hover:border-emerald-500/50 transition-all duration-300"
                    onClick={() => {
                      const resumeUploadElement = document.getElementById('resume-upload');
                      if (resumeUploadElement) {
                        resumeUploadElement.click();
                      }
                    }}
                    
                  >
                    <Upload className="w-4 h-4" />
                    Upload New Resume
                  </button>
                </div>
              ) : (
                <a 
                  href={aboutDataApi?.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg transition-all duration-300"
                >
                  <FileText className="w-4 h-4" />
                  View Resume
                </a>
              )}
            </div>

            {/* Quick Info */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Titles:</span>
                  <span className="text-white font-medium">{aboutDataApi?.title?.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Skills:</span>
                  <span className="text-white font-medium">{aboutDataApi?.skills?.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Description Length:</span>
                  <span className="text-white font-medium">{aboutDataApi?.description?.length} chars</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {loginModal && <AdminLogin isOpen={loginModal} onClose={() => setLoginModal(false)} />}
    </div>
  );
}