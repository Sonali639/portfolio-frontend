import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { X, Briefcase, MapPin, Save } from "lucide-react";
import { addExperience, updateExperience, getExperienceById } from "@/service/api";

interface AddExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  editId?: string;
  fetchExperience?: (id: string) => Promise<any>; // optional for testability
}

interface Experience {
  role: string;
  jobTitle: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  isCurrentJob: boolean;
  description: string;
}

export default function AddExperienceModal({ isOpen, onClose, editId }: AddExperienceModalProps) {
  
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const token = isClient ? localStorage.getItem("token") : null;
  const [showLogin, setShowLogin] = useState(false);
  const [formData, setFormData] = useState<Experience>({
    role: "",
    jobTitle: "",
    company: "",
    location: "",
    start_date: "",
    end_date: "",
    isCurrentJob: false,
    description: "", 
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (editId) {
      getExperienceById(editId).then((res) => {
        setFormData({ ...formData, ...res });
      });
    } else {
      setFormData({
        role: "",
        jobTitle: "",
        company: "",
        location: "",
        start_date: "",
        end_date: "",
        isCurrentJob: false,
        description: "", 
      });
    }
    // eslint-disable-next-line
  }, [editId, isOpen]);

  type FormErrors = {
    role?: string;
    jobTitle?: string;
    company?: string;
    location?: string;
    start_date?: string;
    end_date?: string;
    isCurrentJob?: string;
    description?: string;
  };

  const [errors, setErrors] = useState<{
    role?: string;
    jobTitle?: string;
    company?: string;
    location?: string;
    start_date?: string;
    end_date?: string;
    isCurrentJob?: string;
    description?: string;
  }>({});

  const handleChange = (field: keyof Experience, value: boolean | string) => {
    if (field === 'isCurrentJob') {
      setFormData(prev => ({
        ...prev,
        [field]: value as boolean,
        end_date: value ? 'Present' : prev.end_date
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value as string
      }));
    }
    
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // const handleArrayChange = (field, index, value) => {
  //   const newArray = [...formData[field]];
  //   newArray[index] = value;
  //   setFormData(prev => ({
  //     ...prev,
  //     [field]: newArray
  //   }));
  // };

  // const addArrayItem = (field) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     [field]: [...prev[field], ""]
  //   }));
  // };

  // const removeArrayItem = (field, index) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     [field]: prev[field].filter((_, i) => i !== index)
  //   }));
  // };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    if (!formData.role.trim()) newErrors.role = "Role is required";
    if (!formData.company.trim()) newErrors.company = "Company name is required";
    if (!formData.start_date) newErrors.start_date = "Start date is required";
    if (!formData.isCurrentJob && !formData.end_date) {
      newErrors.end_date = "End date is required for past positions";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!token || token === null) {
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    } 
    if (!validateForm()) return;
    const cleanedData = {
      ...formData,
      // responsibilities: formData?.responsibilities.filter(item => item.trim()),
      // achievements: formData?.achievements.filter(item => item.trim()),
      // technologies: formData?.technologies.filter(item => item.trim())
    };
    console.log(editId,"editId")
    if (editId) {
      await updateExperience(cleanedData, editId);
    } else {
      await addExperience(cleanedData);
    }
    onClose();
    setFormData({
      role: "",
      jobTitle: "",
      company: "",
      location: "", 
      start_date: "",
      end_date: "",
      isCurrentJob: false,
      description: "" 
    });
  };

  const handleClose = () => {
    onClose();
    setFormData({
      role: "",
      jobTitle: "",
      company: "",
      location: "", 
      start_date: "",
      end_date: "",
      isCurrentJob: false,
      description: "", 
    });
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
              <h2 className="text-xl font-semibold text-white">Add Work Experience</h2>
              <p className="text-slate-400 text-sm">Fill in the details of your work experience</p>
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
            <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Company *
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.company ? "border-red-500 focus:ring-red-500/50" : "border-slate-600/50 focus:ring-purple-500/50"
                  }`}
                  placeholder="e.g. Google"
                />
                {errors.company && <p className="mt-1 text-red-400 text-sm">{errors.company}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Role *
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => handleChange("role", e.target.value)}
                  className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.role ? "border-red-500 focus:ring-red-500/50" : "border-slate-600/50 focus:ring-purple-500/50"
                  }`}
                  placeholder="e.g. Senior Frontend Developer"
                />
                {errors.role && <p className="mt-1 text-red-400 text-sm">{errors.role}</p>}
              </div>

            

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                    placeholder="e.g. San Francisco, CA"
                  />
                </div>
              </div>

           

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Start Date *
                </label>
                <input
                  type="month"
                  value={formData.start_date}
                  onChange={(e) => handleChange("start_date", e.target.value)}
                  className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.start_date ? "border-red-500 focus:ring-red-500/50" : "border-slate-600/50 focus:ring-purple-500/50"
                  }`}
                />
                {errors.start_date && <p className="mt-1 text-red-400 text-sm">{errors.start_date}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  End Date {!formData.isCurrentJob && "*"}
                </label>
                <input
                  type="month"
                  value={ formData.isCurrentJob ? "Present" : formData.end_date}
                  onChange={(e) => handleChange("end_date", e.target.value)}
                  disabled={formData.isCurrentJob}
                  className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 transition-all duration-300 disabled:opacity-50 ${
                    errors.end_date ? "border-red-500 focus:ring-red-500/50" : "border-slate-600/50 focus:ring-purple-500/50"
                  }`}
                />
                {errors.end_date && <p className="mt-1 text-red-400 text-sm">{errors.end_date}</p>}
                
                <label className="flex items-center mt-3">
                  <input
                    type="checkbox"
                    checked={
                      formData.isCurrentJob}
                    onChange={(e) => handleChange("isCurrentJob", e.target.checked)}
                    className="w-4 h-4 text-purple-600 bg-slate-700 border-slate-600 rounded focus:ring-purple-500 focus:ring-2"
                  />
                  <span className="ml-2 text-sm text-slate-300">I currently work here</span>
                </label>
              </div>
            </div>

          

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Job Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                rows={4}
                className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-300 resize-none ${
                  errors.description ? "border-red-500 focus:ring-red-500/50" : "border-slate-600/50 focus:ring-purple-500/50"
                }`}
                placeholder="Describe your role and overall responsibilities..."
              />
              {errors.description && <p className="mt-1 text-red-400 text-sm">{errors.description}</p>}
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
            Save Experience
          </button>
        </div>
      </div>
    </div>
  );
}