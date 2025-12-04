/**
 * Decoupled API Client
 * No direct dependency on Axios - uses injected dependencies
 */
export class ApiClient {
    private httpClient: IHttpClient;
    private tokenStorage: ITokenStorage;
    private logger: ILogger;

    constructor(config: ApiClientConfig) {
        this.httpClient = config.httpClient;
        this.tokenStorage = config.tokenStorage;
        this.logger = config.logger;

        // Setup interceptors if httpClient is Axios-based
        if (config.requestInterceptors && config.responseInterceptors) {
            this.setupInterceptors(
                config.requestInterceptors,
                config.responseInterceptors
            );
        }
    }

    /**
     * Setup interceptors (only if using Axios)
     */
    private setupInterceptors(
        requestInterceptors: IRequestInterceptor[],
        responseInterceptors: IResponseInterceptor[]
    ): void {
        // Check if httpClient is AxiosHttpClient
        if (this.httpClient instanceof AxiosHttpClient) {
            const axiosInstance = (this.httpClient as any).axiosInstance as AxiosInstance;

            // Add request interceptors
            requestInterceptors.forEach((interceptor) => {
                axiosInstance.interceptors.request.use(
                    (config) => interceptor.onRequest(config),
                    (error) => interceptor.onRequestError(error)
                );
            });

            // Add response interceptors
            responseInterceptors.forEach((interceptor) => {
                axiosInstance.interceptors.response.use(
                    (response) => interceptor.onResponse(response),
                    (error) => interceptor.onResponseError(error)
                );
            });
        }
    }

    /**
     * Token management methods
     */
    public setAuthToken(token: string): void {
        this.tokenStorage.setToken(token);
    }

    public getAuthToken(): string | null {
        return this.tokenStorage.getToken();
    }

    public clearAuthToken(): void {
        this.tokenStorage.clearToken();
    }

    /**
     * HTTP Methods
     */
    public async get<T>(url: string, config?: any): Promise<ApiResponse<T>> {
        try {
            return await this.httpClient.get<ApiResponse<T>>(url, config);
        } catch (error) {
            this.logger.error('GET request failed:', error);
            throw error;
        }
    }

    public async post<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
        try {
            return await this.httpClient.post<ApiResponse<T>>(url, data, config);
        } catch (error) {
            this.logger.error('POST request failed:', error);
            throw error;
        }
    }

    public async put<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
        try {
            return await this.httpClient.put<ApiResponse<T>>(url, data, config);
        } catch (error) {
            this.logger.error('PUT request failed:', error);
            throw error;
        }
    }

    public async patch<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
        try {
            return await this.httpClient.patch<ApiResponse<T>>(url, data, config);
        } catch (error) {
            this.logger.error('PATCH request failed:', error);
            throw error;
        }
    }

    public async delete<T>(url: string, config?: any): Promise<ApiResponse<T>> {
        try {
            return await this.httpClient.delete<ApiResponse<T>>(url, config);
        } catch (error) {
            this.logger.error('DELETE request failed:', error);
            throw error;
        }
    }
}