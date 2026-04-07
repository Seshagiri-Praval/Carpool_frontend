
export function JWTSetUP(axios:any) {
    axios.interceptors.request.use((config:any) => {
        const token = localStorage.getItem('JWTToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }, (error:any) => Promise.reject(error))
    return axios
}
