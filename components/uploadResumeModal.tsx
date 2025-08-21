import { useState, useCallback } from 'react';
import { CldUploadWidget } from 'next-cloudinary';
import { CldImage } from 'next-cloudinary';
import {   
  X,
  Upload,  
  Briefcase,
  Image as ImageIcon
} from "lucide-react"; 
import AdminLogin from '@/components/login';

interface AddExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  editId?: string;
  fetchExperience?: (id: string) => Promise<any>; // optional for testability
}
 
export default function UploadResumeModal({ isOpen, onClose, editId, fetchExperience }: AddExperienceModalProps) {
  const [imageUrl, setImageUrl] = useState<string>('cld-sample-5');
  const [showLogin, setShowLogin] = useState(false)
  const [publicId, setPublicId] = useState<string>('');
const token = localStorage.getItem("token");
  const handleUploadSuccess = useCallback((result: any) => {
  
    if (result?.info?.secure_url) {
      setImageUrl(result.info.secure_url);
      setPublicId(result.info.public_id);
      console.log('Uploaded image URL:', result.info.secure_url);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (imageUrl) {
      console.log('Final image URL:', imageUrl);
      // Here you can add your form submission logic
    }
  };

  const handleClose = () => {
    onClose();
    
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700/50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
         {showLogin && <AdminLogin isOpen={showLogin} onClose={() => setShowLogin(false)} />}
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Upload Resume</h2>
              <p className="text-slate-400 text-sm">Upload your resume to showcase your experience</p>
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
            {/* Image Upload and Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                          if(!token || token === ""){
                            return setShowLogin(true)
                           
                          }
                          open?.()
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg border-2 border-dashed border-slate-600/50 hover:border-emerald-500/50 transition-all duration-300"
                      >
                        <Upload className="w-4 h-4" />
                        Upload PDF
                      </button>
                    );
                  }}
                </CldUploadWidget>
                
                <div className="text-sm text-slate-400">
                  <p>Accepted formats: PDF</p> 
                </div>
              </div>

              {/* Image Preview */}
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-slate-700/50 p-4">
                {publicId ? (
                  <div className="relative w-full h-48 md:h-64">
                    <CldImage
                      alt="Uploaded preview"
                      src={publicId }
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
                    <p>PDF Preview</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        {/* <div className="flex items-center justify-end gap-4 p-6 border-t border-slate-700/50 bg-slate-800/50">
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
        </div> */}
      </div>
    </div>
  );
} 