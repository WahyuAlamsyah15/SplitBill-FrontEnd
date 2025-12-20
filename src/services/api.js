import axios from 'axios';

// Create a pre-configured instance of axios.
const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// --- Auth Endpoints ---
export const register = (registrationData) => apiClient.post('/auth/register', registrationData); // POST /api/auth/register
export const verifyEmail = (email, otp) => apiClient.post(`/auth/verify-email?email=${email}&otp=${otp}`); // POST /api/auth/verify-email
export const login = (loginData) => apiClient.post('/auth/login', loginData); // POST /api/auth/login
export const logout = () => apiClient.post('/auth/logout'); // POST /api/auth/logout
export const requestPasswordResetOtp = (email) => apiClient.post('/auth/request-password-reset', { email: email }); // POST /api/auth/request-password-reset
export const resetPassword = (email, otp, newPassword) => apiClient.post('/auth/reset-password', { email, otp, newPassword }); // POST /api/auth/reset-password

// --- Bill Endpoints ---
export const getBills = () => apiClient.get('/bills'); // GET /api/bills

export const createBill = (restoId, note) => {
  return apiClient.post('/bills', { restoId, note }); // POST /api/bills
};

export const getBillById = (billId) => apiClient.get(`/bills/${billId}`); // GET /api/bills/{billId} -- Assuming this exists or will be added
export const deleteBill = (billId) => apiClient.delete(`/bills/${billId}`); // DELETE /api/bills/{billId}

// --- Item Endpoints ---
export const getBillItems = (billId) => apiClient.get(`/bills/${billId}/items`); // GET /api/bills/{billId}/items
export const addItem = (billId, item) => apiClient.post(`/bills/${billId}/items`, item); // POST /api/bills/{billId}/items
export const updateItem = (billId, itemId, updates) => apiClient.patch(`/bills/${billId}/items/${itemId}`, updates); // PATCH /api/bills/{billId}/items/{id}
export const deleteItem = (billId, itemId) => apiClient.delete(`/bills/${billId}/items/${itemId}`); // DELETE /api/bills/{billId}/items/{id}

// --- Participant Endpoints ---
export const getBillParticipants = (billId) => apiClient.get(`/bills/${billId}/participants`); // GET /api/bills/{billId}/participants
export const addParticipant = (billId, participant) => apiClient.post(`/bills/${billId}/participants`, participant); // POST /api/bills/{billId}/participants
export const updateParticipant = (billId, participantId, updates) => apiClient.put(`/bills/${billId}/participants/${participantId}`, updates); // PUT /api/bills/{billId}/participants/{id}
export const deleteParticipant = (billId, participantId) => apiClient.delete(`/bills/${billId}/participants/${participantId}`); // DELETE /api/bills/{billId}/participants/{id}

// --- Assignment Endpoints ---
export const updateAssignment = (billId, itemId, participantId, quantityTaken) => apiClient.post(`/bills/${billId}/items/${itemId}/assign/${participantId}`, { quantityTaken }); // POST /api/bills/{billId}/items/{itemId}/assign/{participantId}

// --- Calculation Endpoints ---
export const updateTaxService = (billId, taxType, taxValue, serviceType, serviceValue) => apiClient.patch(`/bills/${billId}/tax-service`, { taxType, taxValue, serviceType, serviceValue }); // PATCH /api/bills/{billId}/tax-service
export const getBillResult = (billId) => apiClient.get(`/bills/${billId}/result`); // GET /api/bills/{billId}/result

// --- Resto Endpoints (for creating a bill) ---
export const createResto = (name) => apiClient.post('/restos', { name }); // POST /api/restos
export const getAllRestos = () => apiClient.get('/restos'); // GET /api/restos

export default apiClient;
