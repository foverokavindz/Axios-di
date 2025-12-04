// ============================================
// DEPENDENCY INJECTION CONTAINER
// ============================================

import axios from 'axios';

/**
 * Factory to create API Client with all dependencies
 */
export class ApiClientFactory {
    static create(
        baseURL: string,
        options: {
            timeout?: number;
            tokenStorageType?: 'localStorage' | 'sessionStorage';
            enableLogging?: boolean;
        } = {}
    ): ApiClient {
        const {
            timeout = 30000,
            tokenStorageType = 'localStorage',
            enableLogging = process.env.NODE_ENV === 'development'
        } = options;

        // Create Axios instance
        const axiosInstance = axios.create({
            baseURL,
            timeout,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Inject dependencies
        const httpClient = new AxiosHttpClient(axiosInstance);
        const tokenStorage =
            tokenStorageType === 'localStorage'
                ? new LocalStorageTokenStorage()
                : new SessionStorageTokenStorage();
        const logger = enableLogging ? new ConsoleLogger() : new SilentLogger();

        // Create interceptors
        const requestInterceptors = [
            new AuthRequestInterceptor(tokenStorage),
            new LoggingRequestInterceptor(logger)
        ];

        const responseInterceptors = [
            new ErrorHandlingResponseInterceptor(tokenStorage, logger)
        ];

        // Create and return API Client
        return new ApiClient({
            httpClient,
            tokenStorage,
            logger,
            requestInterceptors,
            responseInterceptors
        });
    }
}