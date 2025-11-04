import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

// Configuration d'Axios
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Intercepteur de requête
api.interceptors.request.use(
    (config) => {
        console.log('📤 Requête envoyée:', config.method?.toUpperCase(), config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Intercepteur de réponse
api.interceptors.response.use(
    (response) => {
        console.log('📥 Réponse reçue:', response.status, response.config.url);
        return response;
    },
    (error) => {
        console.error('❌ Erreur API:', error.response?.status, error.response?.data?.error || error.message);
        
        // Gestion des erreurs courantes
        if (error.response?.status === 404) {
            console.error('Ressource non trouvée');
        } else if (error.response?.status === 500) {
            console.error('Erreur serveur interne');
        }
        
        return Promise.reject(error);
    }
);

// Packages API
export const packageApi = {
    // Récupérer tous les forfaits
    getAllPackages: () => api.get('/packages'),
    
    // Récupérer un forfait par ID
    getPackageById: (id) => api.get(`/packages/${id}`),
    
    // Créer un nouveau forfait
    createPackage: (packageData) => {
        const formData = new FormData();
        formData.append('name', packageData.name);
        formData.append('description', packageData.description);
        formData.append('price', packageData.price);
        formData.append('category_id', packageData.category_id || '');
        
        if (packageData.image) {
            formData.append('image', packageData.image);
        }
        
        return api.post('/packages', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });
    },
    
    // Mettre à jour un forfait
    updatePackage: (id, packageData) => {
        const formData = new FormData();
        formData.append('name', packageData.name);
        formData.append('description', packageData.description);
        formData.append('price', packageData.price);
        formData.append('category_id', packageData.category_id || '');
        
        if (packageData.image) {
            formData.append('image', packageData.image);
        }
        
        return api.put(`/packages/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });
    },
    
    // Supprimer un forfait
    deletePackage: (id) => api.delete(`/packages/${id}`),
    
    // Récupérer les catégories
    getCategories: () => api.get('/packages/categories')
};

export default api;