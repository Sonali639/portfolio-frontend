"use client";

import { useState, useEffect, Suspense } from "react";
import AddProjectModal from "./modal";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Edit3,
  Trash2,
  Plus,
  Search,
  Filter,
  ExternalLink,
  Github,
  FolderOpen,
  Tag,
  Eye,
} from "lucide-react";
import AddExperienceModal from "./modal";
import { deleteProject, getProjects } from "@/service/api";
import AdminLogin from "../../components/login";
import CircularLoader from "@/components/loading";

interface Project {
  _id: string;
  mainImage: string;
  coverImage: string;
  title: string;
  description: string;
  technologies: string[];
  githubLink: string;
  liveLink: string;
  projectType: string;
}
function AdminProjectsTable() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (params.get("add") === "1") {
      setIsOpen(true);
    }
  }, [params]);

  const handleCloseModal = () => {
    setIsOpen(false);
    router.replace("/projects", { scroll: false });
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [projectDataApi, setProjectDataApi] = useState<Project[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    getProjects().then((data) => {
      console.log(data, "data");
      setShowLoader(false);
      setProjectDataApi(data);
    });
  }, []);

  console.log(projectDataApi, "projectDataApi");
  //   const projectTypes = ["all", "Full Stack", "Frontend", "Backend", "Mobile"];
  const projectTypes = ["all", "Personal", "Client", "Design"];

  const filteredProjects = projectDataApi?.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === "all" || project.projectType === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string) => {
    if (!token) {
      return setShowLogin(true);
    }
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjectDataApi(projectDataApi.filter((p) => p._id !== id));
      deleteProject(id).then((data) => {
        console.log(data);
      });
      getProjects().then((data) => {
        setProjectDataApi(data);
      });
    }
  };

  const handleEdit = (id: string) => {
    if (!token) {
      return setShowLogin(true);
    }
    setIsOpen(true);
    setEditId(id);
    // Add edit functionality
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {showLoader && <CircularLoader />}
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <FolderOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Projects Management
              </h1>
              <p className="text-slate-400">Manage your portfolio projects</p>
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
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                />
              </div>

              {/* Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="pl-10 pr-8 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 appearance-none cursor-pointer"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-slate-800">
                      {type === "all" ? "All Types" : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Add Project Button */}
            <button
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-lg"
              onClick={() => {
                if (!token) {
                  return setShowLogin(true);
                }
                setEditId(null);
                setIsOpen(true);
              }}
            >
              <Plus className="w-4 h-4" />
              Add Project
            </button>
            <AddProjectModal
              isOpen={isOpen}
              editId={editId}
              onClose={handleCloseModal}
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">
                    Project
                  </th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">
                    Type
                  </th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">
                    Technologies
                  </th>
                  <th className="text-left py-4 px-6 text-slate-300 font-semibold">
                    Links
                  </th>
                  <th className="text-center py-4 px-6 text-slate-300 font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects?.map((project: any, index: number) => (
                  <tr
                    key={project._id}
                    className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors duration-300"
                  >
                    {/* Project Info */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <div className="relative group">
                          <img
                            src={project.mainImage}
                            alt={project.title}
                            className="w-12 h-12 rounded-lg object-cover border border-slate-600"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                            <Eye className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-white font-semibold truncate">
                            {project.title}
                          </h3>
                          <p className="text-slate-400 text-sm truncate max-w-xs">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Project Type */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          project.projectType === "Personal"
                            ? "bg-purple-500/20 text-purple-300"
                            : project.projectType === "Client"
                            ? "bg-blue-500/20 text-blue-300"
                            : project.projectType === "Design"
                            ? "bg-green-500/20 text-green-300"
                            : "bg-orange-500/20 text-orange-300"
                        }`}
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {project.projectType}
                      </span>
                    </td>

                    {/* Technologies */}
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {project.technologies
                          .slice(0, 3)
                          .map((tech: string, techIndex: number) => (
                            <span
                              key={techIndex}
                              className="inline-flex items-center px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                        {project.technologies.length > 3 && (
                          <span className="inline-flex items-center px-2 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-md">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Links */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 bg-slate-700/50 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                          >
                            <Github className="w-4 h-4 text-slate-400 group-hover:text-white" />
                          </a>
                        )}
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 bg-slate-700/50 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                          >
                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white" />
                          </a>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(project._id)}
                          className="w-8 h-8 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-200 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(project._id)}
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
          {filteredProjects?.length === 0 && (
            <div className="text-center py-12">
              <FolderOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-slate-300 text-lg font-semibold mb-2">
                No projects found
              </h3>
              <p className="text-slate-500">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-6 flex items-center justify-between text-slate-400 text-sm">
          <span>
            Showing {projectDataApi?.length} of {projectDataApi?.length}{" "}
            projects
          </span>
          <div className="flex items-center gap-4">
            <span>
              {
                projectDataApi?.filter((p) => p.projectType === "Personal")
                  .length
              }{" "}
              Personal
            </span>
            <span>
              {projectDataApi?.filter((p) => p.projectType === "Client").length}{" "}
              Client
            </span>
            <span>
              {projectDataApi?.filter((p) => p.projectType === "Design").length}{" "}
              Design
            </span>
          </div>
        </div>
      </div>
      {showLogin && (
        <AdminLogin isOpen={showLogin} onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="text-white">Loading projects...</div>}>
      <AdminProjectsTable />
    </Suspense>
  );
}
