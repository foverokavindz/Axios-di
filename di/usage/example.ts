// ============================================
// SERVICE LAYER (Unchanged)
// ============================================

interface User {
    id: string;
    name: string;
    email: string;
}

export class UserService {
    constructor(private api: ApiClient) { }

    async getUser(userId: string): Promise<ApiResponse<User>> {
        return this.api.get<User>(`/users/${userId}`);
    }

    async createUser(userData: Omit<User, 'id'>): Promise<ApiResponse<User>> {
        return this.api.post<User>('/users', userData);
    }
}

// Usage with DI
const userService = new UserService(apiClient);

export default apiClient;