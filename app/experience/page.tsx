'use client'


import { useEffect, useState } from "react";
import { 
  Edit3, 
  Trash2, 
  Plus, 
  Search,  
  FolderOpen, 
} from "lucide-react";
import AddExperienceModal from "./modal";
import { deleteExperience, getExperience, updateExperience } from "@/service/api";
import AdminLogin from "../../components/login";
import CircularLoader from "@/components/loading";
import { formatMonthYear } from "@/lib/utils";


interface Experience {
  _id: string;
  company: string;
  role: string;
  start_date: string;
  end_date: string;
  location: string;
}

export default function Experience() {
  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState<string|null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [token, setToken] = useState<string|null>(null);
  const [showLogin, setShowLogin] = useState(false); 
  const [experiencesDataApi, setExperiencesDataApi] = useState<Experience[]>([]);
  useEffect(() => {
    setToken(localStorage.getItem("token"));
    
  }, []);
  // const token = localStorage.getItem("token");
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
   
      getExperience().then((res) => {
        setExperiencesDataApi(res);
        setShowLoader(false)
      });
    
    
  }, []);
console.log(experiencesDataApi,"experiencesDataApi")
  // // Experience data based on schema
  // const [experiences, setExperiences] = useState([
  //   {
  //     _id: "1",
  //     company: "Traversia Technology Pvt. Ltd",
  //     role: "Software Engineer",
  //     start_date: "Jan 2022",
  //     end_date: "Present",
  //     location: "Remote"
  //   },
  //   {
  //     _id: "2",
  //     company: "Acme Corp",
  //     role: "Frontend Developer",
  //     start_date: "Jun 2020",
  //     end_date: "Dec 2021",
  //     location: "Bangalore, India"
  //   },
  //   {
  //     _id: "3",
  //     company: "Globex Solutions",
  //     role: "Intern",
  //     start_date: "Jan 2020",
  //     end_date: "May 2020",
  //     location: "Mumbai, India"
  //   }
  // ]);

  // For search functionality (search by company or role)
  const filteredExperiences = experiencesDataApi.filter(exp => {
    const matchesSearch =
      exp?.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp?.role?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleDelete = (id:string) => {
    if (!token) {
      
      return setShowLogin(true);
     }
    if (window.confirm("Are you sure you want to delete this experience?")) {
      deleteExperience(id).then(() => {
        getExperience().then((res) => {
          setExperiencesDataApi(res);
        });
      });
    }
  };


  const handleEdit = (id:string) => {
    //gettoken from local storage
  
    if (!token) {
      
     return setShowLogin(true);
    }
    setEditId(id);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setEditId(null);
    getExperience().then((res) => setExperiencesDataApi(res));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8  ">
      <div className="max-w-7xl mx-auto">
        {showLoader && <CircularLoader/>}
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
          <FolderOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Experiences Management</h1>
              <p className="text-slate-400">Manage your work experiences</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="flex gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search experiences..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                />
              </div>

              
           
            </div>

            {/* Add Experience Button */}
            <button onClick={() => { if(!token){return setShowLogin(true); }  setIsOpen(true); setEditId(null); }}  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              <Plus className="w-4 h-4" />
              Add Experience
            </button>
           
                        <AddExperienceModal isOpen={isOpen} onClose={handleCloseModal} editId={editId || undefined} />
          </div>
        </div>

        {/* Table */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">Company</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">Role</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">Start Date</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">End Date</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">Location</th>
                  <th className="text-center py-4 px-6 text-slate-300 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExperiences.map((exp, index) => (
                  <tr 
                    key={exp._id} 
                    className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors duration-300"
                  >
                    <td className="py-4 px-6 text-white font-semibold">{exp.company}</td>
                    <td className="py-4 px-6 text-slate-300">{exp.role}</td>
                    <td className="py-4 px-6 text-slate-300">{formatMonthYear(exp.start_date)}</td>
                    <td className="py-4 px-6 text-slate-300">
                      {exp.end_date === 'Present' ? 'Present' : formatMonthYear(exp.end_date)}
                    </td>
                    <td className="py-4 px-6 text-slate-300">{exp.location}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(exp._id)}
                          className="w-8 h-8 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(exp._id)}
                          className="w-8 h-8 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredExperiences.length === 0 && (
            <div className="text-center py-12">
              <FolderOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-slate-300 text-lg font-semibold mb-2">No experiences found</h3>
              <p className="text-slate-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-6 flex items-center justify-between text-slate-400 text-sm">
          <span>Showing {filteredExperiences.length} of {experiencesDataApi.length} experiences</span>
        </div>
        <AdminLogin isOpen={showLogin} onClose={() => setShowLogin(false)} />
      </div>
    </div>
  );
}