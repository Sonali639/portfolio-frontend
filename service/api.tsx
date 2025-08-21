import { API_ENDPOINTS } from "./constant";

const getToken = () => {
    return localStorage.getItem('token');  
}



export const getProjects = async () => {
    const response = await fetch(API_ENDPOINTS.projects);
    const data = await response.json();
    return data;
}

export const addProject = async (project: any) => {
    const response = await fetch(API_ENDPOINTS.projects, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify(project),
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const updateProject = async (project: any) => {
    const response = await fetch(API_ENDPOINTS.projects, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify(project),
    });
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const deleteProject = async (id: string) => {
    const response = await fetch(`${API_ENDPOINTS.projects}/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const getProjectById = async (id: string) => {
    const response = await fetch(`${API_ENDPOINTS.projects}/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        }
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const updateProjectById = async (id: string, project: any) => {
    const response = await fetch(`${API_ENDPOINTS.projects}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify(project),
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

//about 
export const getAbout = async () => {
    const response = await fetch(API_ENDPOINTS.about);
    const data = await response.json();
    return data;
}

export const updateAbout = async (about: any) => {
    const response = await fetch(API_ENDPOINTS.about, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify(about),
    });
    
    if (response.status === 401) {
        //return to unauthorized page
        window.location.href = '/unauthorized?redirected=true';
        // throw new Error('Unauthorized: Please log in again');
    }
    
    const data = await response.json();
    return data;
}


//experience 
export const getExperience = async () => {
    const response = await fetch(API_ENDPOINTS.experience);
    const data = await response.json();
    return data;
}

export const updateExperience = async (experience: any,id:string) => {
    const response = await fetch(`${API_ENDPOINTS.experience}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify(experience),
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const deleteExperience = async (id: string) => {
    const response = await fetch(`${API_ENDPOINTS.experience}/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const addExperience= async (project: any) => {
    const response = await fetch(API_ENDPOINTS.experience, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify(project),
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const getExperienceById = async (id: string) => {
    const response = await fetch(`${API_ENDPOINTS.experience}/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        }
    });
    
    if (response.status === 401) {
        window.location.href = '/unauthorized?redirected=true';
    }
    
    const data = await response.json();
    return data;
}

export const login = async (user: any) => {
    const response = await fetch(API_ENDPOINTS.login, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });
    
    if (response.status === 401) {
        throw new Error('Unauthorized: Invalid credentials');
    }
    
    const data = await response.json();
    return data;
}