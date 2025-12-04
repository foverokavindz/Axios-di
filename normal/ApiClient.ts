import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';


export class ApiClient {
    private axiosInstance: AxiosInstance;

    constructor(config: ApiClientConfig) {
        this.axiosInstance = axios.create({
            baseURL: config.baseURL,
            timeout: config.timeout || 30000,
            headers: {
                'Content-Type': 'application/json',
                ...config.headers
            }
        });

        this.setupInterceptors();
    }

    private setupInterceptors(): void {
        // Request interceptor - add auth token, logging, etc.
        this.axiosInstance.interceptors.request.use(
            (config) => {
                // Add auth token if available
                const token = this.getAuthToken();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                // Log request in development
                if (process.env.NODE_ENV === 'development') {
                    console.log('📤 Request:', config.method?.toUpperCase(), config.url);
                }

                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Response interceptor - handle errors globally
        this.axiosInstance.interceptors.response.use(
            (response) => {
                // Log response in development
                if (process.env.NODE_ENV === 'development') {
                    console.log('📥 Response:', response.status, response.config.url);
                }
                return response;
            },
            async (error: AxiosError) => {
                return this.handleError(error);
            }
        );
    }

    private getAuthToken(): string | null {
        // Implement your token retrieval logic
        return localStorage.getItem('authToken');
    }

    /**
     * Set auth token
     */
    public setAuthToken(token: string): void {
        localStorage.setItem('authToken', token);
    }

    /**
     * Clear auth token
     */
    public clearAuthToken(): void {
        localStorage.removeItem('authToken');
    }

    private async handleError(error: AxiosError): Promise<ApiResponse<null>> {
        if (error.response) {
            // Server responded with error
            const response = error.response.data as ApiResponse<null>;

            // Handle 401 - redirect to login
            if (error.response.status === 401) {
                this.clearAuthToken();
                window.location.href = '/login';
            }

            return response;
        } else if (error.request) {
            // Request made but no response
            return {
                success: false,
                data: null,
                message: 'No response from server',
                errors: [
                    {
                        code: 'NETWORK_ERROR',
                        message: 'Unable to reach the server. Please check your connection.'
                    }
                ],
                statusCode: 0,
                timestamp: new Date().toISOString()
            };
        } else {
            // Something else happened
            return {
                success: false,
                data: null,
                message: 'Request failed',
                errors: [
                    {
                        code: 'REQUEST_ERROR',
                        message: error.message
                    }
                ],
                statusCode: 0,
                timestamp: new Date().toISOString()
            };
        }
    }

    /**
     * GET request
     */
    public async get<T>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        try {
            const response = await this.axiosInstance.get<ApiResponse<T>>(url, config);
            return response.data;
        } catch (error) {
            return this.handleError(error as AxiosError) as Promise<ApiResponse<T>>;
        }
    }

    /**
     * POST request
     */
    public async post<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        try {
            const response = await this.axiosInstance.post<ApiResponse<T>>(url, data, config);
            return response.data;
        } catch (error) {
            return this.handleError(error as AxiosError) as Promise<ApiResponse<T>>;
        }
    }

    /**
     * PUT request
     */
    public async put<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        try {
            const response = await this.axiosInstance.put<ApiResponse<T>>(url, data, config);
            return response.data;
        } catch (error) {
            return this.handleError(error as AxiosError) as Promise<ApiResponse<T>>;
        }
    }

    /**
     * PATCH request
     */
    public async patch<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        try {
            const response = await this.axiosInstance.patch<ApiResponse<T>>(url, data, config);
            return response.data;
        } catch (error) {
            return this.handleError(error as AxiosError) as Promise<ApiResponse<T>>;
        }
    }

    /**
     * DELETE request
     */
    public async delete<T>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        try {
            const response = await this.axiosInstance.delete<ApiResponse<T>>(url, config);
            return response.data;
        } catch (error) {
            return this.handleError(error as AxiosError) as Promise<ApiResponse<T>>;
        }
    }

    /**
     * Upload file with progress tracking
     */
    public async uploadFile<T>(
        url: string,
        file: File,
        onUploadProgress?: (progressEvent: any) => void
    ): Promise<ApiResponse<T>> {
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await this.axiosInstance.post<ApiResponse<T>>(url, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                onUploadProgress
            });
            return response.data;
        } catch (error) {
            return this.handleError(error as AxiosError) as Promise<ApiResponse<T>>;
        }
    }

    /**
     * Download file
     */
    public async downloadFile(url: string, filename: string): Promise<void> {
        try {
            const response = await this.axiosInstance.get(url, {
                responseType: 'blob'
            });

            const blob = new Blob([response.data]);
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(downloadUrl);
        } catch (error) {
            console.error('Download failed:', error);
            throw error;
        }
    }
}