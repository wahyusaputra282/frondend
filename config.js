// ===========================================
// FRONTEND API CONFIGURATION
// ===========================================
// File ini berisi konfigurasi URL API untuk semua service
// Ubah nilai di bawah sesuai dengan setup Anda

const API_CONFIG = {
    // Auth Service URL
    // Port default: 3001 (sesuaikan dengan .env di auth-service)
    AUTH_SERVICE_URL: 'http://localhost:3001',
    
    // Member Service URL  
    // Port default: 3002 (sesuaikan dengan .env di member-service)
    MEMBER_SERVICE_URL: 'http://localhost:3002',
    
    // Frontend Port (untuk referensi saja)
    FRONTEND_PORT: 8080
};

// API Endpoints (otomatis di-generate dari config di atas)
const API_ENDPOINTS = {
    // Auth endpoints
    AUTH: {
        LOGIN: `${API_CONFIG.AUTH_SERVICE_URL}/api/auth/login`,
        REGISTER: `${API_CONFIG.AUTH_SERVICE_URL}/api/auth/register`,
        VERIFY: `${API_CONFIG.AUTH_SERVICE_URL}/api/auth/verify`
    },
    
    // Member endpoints
    MEMBER: {
        BASE: `${API_CONFIG.MEMBER_SERVICE_URL}/api/members`,
        BY_ID: (id) => `${API_CONFIG.MEMBER_SERVICE_URL}/api/members/${id}`
    },
    
    // Health check
    HEALTH: {
        AUTH: `${API_CONFIG.AUTH_SERVICE_URL}/health`,
        MEMBER: `${API_CONFIG.MEMBER_SERVICE_URL}/health`
    }
};

// Export untuk digunakan di file HTML lain
// Jika menggunakan module system
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_CONFIG, API_ENDPOINTS };
}
