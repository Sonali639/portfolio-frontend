export const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const API_ENDPOINTS = {
    projects: `${baseUrl}/api/projects`,
    about: `${baseUrl}/api/about`,
    experience: `${baseUrl}/api/experience`,
    login: `${baseUrl}/auth/login`,
}