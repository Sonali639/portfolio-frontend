import { useEffect, useState, useRef, ChangeEvent, useCallback } from "react";
import { useRouter } from 'next/navigation';
import {
  X,
  Briefcase,
  Save,
  Plus,
  Trash2,
  Eye,
  UploadCloud,
  ImageIcon,
  Upload
} from "lucide-react";
import { addProject, getProjectById, updateProjectById } from "@/service/api";
import { CldImage, CldUploadWidget } from "next-cloudinary";

type ProjectType = 'Personal' | 'Client' | 'Design'  ;

interface FormDataProps {
  mainImage: string;
  coverImage: string;
  title: string;
  projectType: ProjectType;
  githubLink: string;
  liveLink: string;
  description: string;
  technologies: string[];
}

interface Errors {
  [key: string]: string;
}

interface BaseInputProps {
  label: string;
  field: keyof FormDataProps;
  value: string | string[];
  onChange: (field: keyof FormDataProps, value: string) => void;
  error?: string;
  placeholder?: string;
}

interface InputProps extends Omit<BaseInputProps, 'value'> {
  value: string;
  icon?: React.ReactNode;
}

interface TextareaProps extends Omit<BaseInputProps, 'value'> {
  value: string;
}

interface ImageUploadProps extends Omit<BaseInputProps, 'value'> {
  value: string;
}

interface SelectProps extends Omit<BaseInputProps, 'value'> {
  value: string;
  options: string[];
}

interface DynamicListProps {
  field: keyof FormDataProps;
  label: string;
  items: string[];
  onChange: (field: keyof FormDataProps, index: number, value: string) => void;
  onAdd: (field: keyof FormDataProps) => void;
  onRemove: (field: keyof FormDataProps, index: number) => void;
}

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  editId: string | null;
}



export default function AddProjectModal({ isOpen, onClose, editId }: AddProjectModalProps) {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [imageUrl2, setImageUrl2] = useState<string>('');
  const [publicId, setPublicId] = useState<string>('');
  const [publicId2, setPublicId2] = useState<string>('');
  const [formData, setFormData] = useState<FormDataProps>({
    mainImage: imageUrl,
    coverImage: imageUrl2,
    title: "",  
    projectType: "Personal", 
    githubLink: "",
    liveLink: "",
    description: "",
    technologies: [""]
  });

  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
   const handleUploadSuccess = useCallback((result: any) => {
    
      if (result?.info?.secure_url) {
        setImageUrl(result.info.secure_url);
        setPublicId(result.info.public_id);
        setFormData(prev => ({ ...prev, mainImage: result.info.secure_url }));
        console.log('Uploaded image URL:', result.info.secure_url);
      }
    }, []);
    const handleUploadSuccess2 = useCallback((result: any) => {
    
      if (result?.info?.secure_url) {
        setImageUrl2(result.info.secure_url);
        setPublicId2(result.info.public_id);
        setFormData(prev => ({ ...prev, coverImage: result.info.secure_url }));
        console.log('Uploaded image URL:', result.info.secure_url);
      }
    }, []);
    
    // const handleUploadSuccess2 = useCallback((result: any) => {
    
    //   if (result?.info?.secure_url) {
    //     setImageUrl2(result.info.secure_url);
    //     setPublicId2(result.info.public_id);
    //     console.log('Uploaded image URL:', result.info.secure_url);
    //   }
    // }, []);
  const token = isClient ? localStorage.getItem("token") : null;
  const [errors, setErrors] = useState<Errors>({});
  const projectTypes: ProjectType[] = ["Personal", "Client", "Design"];
  
useEffect(() => {
  if (!isOpen) return;
  if (editId) {
    getProjectById(editId).then((data) => {
      setFormData(data);
      setImageUrl(data.mainImage);
      setImageUrl2(data.coverImage);
    });
  } else {
    setFormData({
      mainImage: imageUrl,
      coverImage: imageUrl2,
      title: "",
      
      projectType: "Personal",
      githubLink: "",
      liveLink: "",
      description: "",
      technologies: [""]
    });
  }
}, [editId, isOpen]);
  const handleChange = (field: keyof FormDataProps, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handleArrayChange = (field: keyof FormDataProps, index: number, value: string) => {
    const fieldValue = formData[field];
    if (Array.isArray(fieldValue)) {
      const updated = [...fieldValue];
      updated[index] = value;
      setFormData(prev => ({ ...prev, [field]: updated }));
    }
  };

  const addArrayItem = (field: keyof FormDataProps) => {
    setFormData(prev => {
      const fieldValue = prev[field];
      if (Array.isArray(fieldValue)) {
        return { ...prev, [field]: [...fieldValue, ""] };
      }
      return prev;
    });
  };

  const removeArrayItem = (field: keyof FormDataProps, index: number) => {
    setFormData(prev => {
      const fieldValue = prev[field];
      if (Array.isArray(fieldValue)) {
        return { ...prev, [field]: fieldValue.filter((_, i) => i !== index) };
      }
      return prev;
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    if (!formData.title.trim()) newErrors.title = "Project title is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!token || token === null) {
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (!validateForm()) return;
    const cleanedData = {
      ...formData,
      technologies: formData.technologies.filter(t => t.trim())
    };
    console.log("Experience Data:", cleanedData);
    if (editId) {
      updateProjectById(editId, cleanedData);
    } else {
      addProject(cleanedData);
    }
    onClose();
  };

  if (!isOpen) return null;

  console.log(imageUrl,"imageUrl")
  console.log(publicId,"imageUrl2")

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700/50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Add Project</h2>
              <p className="text-slate-400 text-sm">Fill in the details of your project</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8  hover:cursor-pointer  h-8 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg flex items-center justify-center">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)] space-y-6">
          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Project Title *" field="title" value={formData.title} onChange={handleChange} error={errors.title} placeholder="e.g. Portfolio Website" />
         
          <Select label="Project Type" field="projectType" value={formData.projectType} onChange={handleChange} options={projectTypes} />
            <Input label="Project Link" field="liveLink" value={formData.liveLink} onChange={handleChange} placeholder="https://example.com" />
            <Input label="Github Link" field="githubLink" value={formData.githubLink} onChange={handleChange} placeholder="https://github.com/..." />
          </div>

          <Textarea label="Project Description *" field="description" value={formData.description} onChange={handleChange} error={errors.description} placeholder="Describe the project..." />

          <DynamicList field="technologies" label="Technologies Used" items={formData.technologies} onChange={handleArrayChange} onAdd={addArrayItem} onRemove={removeArrayItem} />
      {/* <div className="flex gap-6">
          <ImageUpload label="Main Image *" field="mainImage" value={formData.mainImage} onChange={handleChange} error={errors.mainImage} />
<ImageUpload label="Cover Image *" field="coverImage" value={formData.coverImage} onChange={handleChange} error={errors.coverImage} />
</div> */}

<h5 className="block text-sm font-medium text-slate-300 mb-2">Upload Images</h5>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
  <div className="space-y-4">
                <CldUploadWidget
                  uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                  onSuccess={handleUploadSuccess}
                  options={{
                    sources: ['local', 'camera', 'unsplash', 'url'],
                    multiple: false,
                    maxFiles: 1,
                    styles: {
                      palette: {
                        window: '#1e293b',
                        sourceBg: '#0f172a',
                        windowBorder: '#334155',
                        tabIcon: '#94a3b8',
                        inactiveTabIcon: '#64748b',
                        menuIcons: '#94a3b8',
                        link: '#38bdf8',
                        action: '#0ea5e9',
                        inProgress: '#38bdf8',
                        complete: '#10b981',
                        error: '#ef4444',
                        textDark: '#1e293b',
                        textLight: '#f8fafc'
                      },
                      fonts: {
                        default: null,
                        '"Inter", sans-serif': {
                          url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap',
                          active: true
                        }
                      }
                    }
                  }}
                >
                  {({ open }) => {
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          // if(!token || token === ""){
                          //   return setShowLogin(true)
                           
                          // }
                          open?.()
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg border-2 border-dashed border-slate-600/50 hover:border-blue-500/70 transition-all duration-300"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Main Image
                      </button>
                    );
                  }}
                </CldUploadWidget>
                
                <div className="text-sm text-slate-400">
                  <p>Accepted formats: JPG, PNG</p>
                  <p>Max size: 5MB</p>
                </div>
              </div>

              {/* Image Preview */}
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-slate-700/50 p-4">
                {imageUrl ? (
                  <div className="relative w-full h-48 md:h-64">
                    <CldImage
                      alt="Uploaded preview"
                      src={imageUrl }
                      width={500}
                      height={500}
                      crop="fill"
                      gravity="auto"
                      className="w-full h-auto max-h-[500px] object-contain rounded-lg"
                      style={{
                        maxWidth: '100%',
                        maxHeight: '260px',
                        aspectRatio: 'auto'
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-500">
                    <ImageIcon className="w-12 h-12 mb-2" />
                    <p>Image preview</p>
                  </div>
                )}
              </div>
  </div>

  <div>
  <div className="space-y-4">
                <CldUploadWidget
                  uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                  onSuccess={handleUploadSuccess2}
                  options={{
                    sources: ['local', 'camera', 'unsplash', 'url'],
                    multiple: false,
                    maxFiles: 1,
                    styles: {
                      palette: {
                        window: '#1e293b',
                        sourceBg: '#0f172a',
                        windowBorder: '#334155',
                        tabIcon: '#94a3b8',
                        inactiveTabIcon: '#64748b',
                        menuIcons: '#94a3b8',
                        link: '#38bdf8',
                        action: '#0ea5e9',
                        inProgress: '#38bdf8',
                        complete: '#10b981',
                        error: '#ef4444',
                        textDark: '#1e293b',
                        textLight: '#f8fafc'
                      },
                      fonts: {
                        default: null,
                        '"Inter", sans-serif': {
                          url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap',
                          active: true
                        }
                      }
                    }
                  }}
                >
                  {({ open }) => {
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          // if(!token || token === ""){
                          //   return setShowLogin(true)
                           
                          // }
                          open?.()
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg border-2 border-dashed border-slate-600/50 hover:border-blue-500/70 transition-all duration-300"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Cover Image
                      </button>
                    );
                  }}
                </CldUploadWidget>
                
                <div className="text-sm text-slate-400">
                  <p>Accepted formats: JPG, PNG</p>
                  <p>Max size: 5MB</p>
                </div>
              </div>

              {/* Image Preview */}
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-slate-700/50 p-4">
                {imageUrl2 ? (
                  <div className="relative w-full h-48 md:h-64">
                    <CldImage
                      alt="Uploaded preview"
                      src={imageUrl2  }
                      width={500}
                      height={500}
                      crop="fill"
                      gravity="auto"
                      className="w-full h-auto max-h-[500px] object-contain rounded-lg"
                      style={{
                        maxWidth: '100%',
                        maxHeight: '260px',
                        aspectRatio: 'auto'
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-500">
                    <ImageIcon className="w-12 h-12 mb-2" />
                    <p>Image preview</p>
                  </div>
                )}
              </div>
  </div>
              
            </div>
     </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-6 border-t border-slate-700/50 bg-slate-800/50">
          <button onClick={onClose} className="px-6 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg">Cancel</button>
          <button onClick={handleSubmit} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-lg">
            <Save className="w-4 h-4" /> Save Project
          </button>
        </div>
      </div>
    </div>
  );
}

function Input({ label, field, value, onChange, error = "", icon = null, placeholder = "" }: InputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">{icon}</div>}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          className={`w-full ${icon ? 'pl-10' : 'px-4'} pr-4 py-3 bg-slate-700/50 border ${error ? 'border-red-500' : 'border-slate-600/50'} rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-300`}
          placeholder={placeholder}
        />
      </div>
      {error && <p className="mt-1 text-red-400 text-sm">{error}</p>}
    </div>
  );
}

function Textarea({ label, field, value, onChange, error = "", placeholder = "" }: TextareaProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        rows={4}
        className={`w-full px-4 py-3 bg-slate-700/50 border ${error ? 'border-red-500' : 'border-slate-600/50'} rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-300 resize-none`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-red-400 text-sm">{error}</p>}
    </div>
  );
}
 

function ImageUpload({ label, field, value, onChange, error }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onChange(field, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerUpload = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>

      <div className=" ">
        <div
          onClick={triggerUpload}
          className="relative w-40 h-32  flex items-center justify-center gap-2 px-4 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg border-2 border-dashed border-slate-600/50 hover:border-blue-500/50 transition-all duration-300 overflow-hidden cursor-pointer group"
        >
          {value && value !== "" ? (
            <>
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                <UploadCloud className="w-6 h-6 text-white" />
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
              Click to Upload
            </div>
          )}
        </div>

        <div className="flex pt-2 flex-col gap-2">
          {value && (
            <button
              type="button"
              onClick={() => window.open(value, "_blank")}
              className="flex items-center gap-1 text-blue-400 hover:underline text-sm"
            >
              <Eye className="w-4 h-4" /> Preview
            </button>
          )}

          {/* <button
            type="button"
            onClick={triggerUpload}
            className="flex items-center gap-1 text-green-400 hover:underline text-sm"
          >
            <UploadCloud className="w-4 h-4" /> Upload
          </button> */}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && <p className="mt-1 text-red-400 text-sm">{error}</p>}
    </div>
  );
}

function Select({ label, field, value, onChange, options = [] }: SelectProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function DynamicList({ field, label, items, onChange, onAdd, onRemove }: DynamicListProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3">
            <input
              type="text"
              value={item}
              onChange={(e) => onChange(field, index, e.target.value)}
              className="flex-1 px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              placeholder="e.g. React, Node.js"
            />
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onRemove(field, index)}
                className="w-12 h-12 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => onAdd(field)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-600/30 text-slate-300 rounded-lg border-2 border-dashed border-slate-600/50 hover:border-blue-500/50"
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>
    </div>
  );
}