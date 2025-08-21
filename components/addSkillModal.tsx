import AdminLogin from "@/components/login";
import { getAbout, updateAbout } from "@/service/api";
import {   
  X,
  Upload,  
  Save,
  Briefcase,
  LogIn
} from "lucide-react"; 
import { useEffect, useState } from "react";

interface AddExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  editId?: string;
  fetchExperience?: (id: string) => Promise<any>; // optional for testability
}
 
export default function AddSkillModal({ isOpen, onClose, editId, fetchExperience }: AddExperienceModalProps) {
const [aboutDataApiSkill, setAboutDataApiSkill] = useState([]);
const [login, setLogin] = useState(false);
const [token, setToken] = useState<string | null>(null);
 const [skill, setSkill]= useState({
    image:"",
    name:"",
 })
const handleImageChange = (e:any) => {
    const image = e.target.value;
  setSkill((prevSkill) => ({
    ...prevSkill,
    image,  
  }));
};
useEffect(()=>{
const ss = localStorage.getItem('token')
setToken(ss)
},[])

const handleNameChange = (e:any) => {
  const name = e.target.value;
  setSkill((prevSkill) => ({
    ...prevSkill,
    name,  // Update the skill name
  }));
};
useEffect(()=>{
getAbout().then((data)=>{
        setAboutDataApiSkill(data?.skills) 
    //   setAboutData(data);
    })
},[]) 

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    if(!token || token === null){
       return setLogin(true)
    }
    updateAbout({ 
  skills: [...aboutDataApiSkill, skill] // Add the new skill to the existing ones
})

    onClose()
  };

  const handleClose = () => {
    onClose();
    
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700/50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Add Skill</h2>
              <p className="text-slate-400 text-sm">Add your skills to highlight your expertise</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 bg-slate-700/50  hover:cursor-pointer  hover:bg-slate-600/50 rounded-lg flex items-center justify-center transition-colors duration-300"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> 
                    <input
  type="text"
  value={skill.name}
  onChange={handleNameChange}  // Use handleNameChange here
  placeholder="Skill name..."
  className="px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
/>

<input
  type="text"
  value={skill.image}
  onChange={handleImageChange}  // Use handleImageChange here
  placeholder="Image URL..."
  className="px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
/>

            
            </div>

          

         
        
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-4 p-6 border-t border-slate-700/50 bg-slate-800/50">
          <button
            type="button"
            onClick={handleClose}
            className="px-6 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-all duration-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Save className="w-4 h-4" />
            Save Skill
          </button>
        </div>
      </div>
       <AdminLogin isOpen={login} onClose={() => setLogin(false)} />
    </div>
  );
}