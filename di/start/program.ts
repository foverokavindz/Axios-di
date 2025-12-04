// ============================================
// USAGE EXAMPLES
// ============================================

// Example 1: Create API client using factory (Recommended)
const apiClient = ApiClientFactory.create('https://api.example.com/v1', {
    timeout: 10000,
    tokenStorageType: 'localStorage',
    enableLogging: true
});

// Example 2: Manual dependency injection (Advanced - Full control)
const customAxiosInstance = axios.create({
    baseURL: 'https://api.example.com/v1',
    timeout: 15000
});

const customApiClient = new ApiClient({
    httpClient: new AxiosHttpClient(customAxiosInstance),
    tokenStorage: new LocalStorageTokenStorage(),
    logger: new ConsoleLogger(true),
    requestInterceptors: [
        new AuthRequestInterceptor(new LocalStorageTokenStorage()),
        new LoggingRequestInterceptor(new ConsoleLogger())
    ],
    responseInterceptors: [
        new ErrorHandlingResponseInterceptor(
            new LocalStorageTokenStorage(),
            new ConsoleLogger()
        )
    ]
});

// Example 3: Custom implementations
class CustomLogger implements ILogger {
    log(message: string, ...args: any[]): void {
        // Send to external logging service
        console.log(`[Custom Logger] ${message}`, ...args);
    }
    error(message: string, ...args: any[]): void {
        // Send error to monitoring service like Sentry
        console.error(`[Custom Logger] ${message}`, ...args);
    }
    warn(message: string, ...args: any[]): void {
        console.warn(`[Custom Logger] ${message}`, ...args);
    }
}

class CookieTokenStorage implements ITokenStorage {
    constructor(private cookieName: string = 'authToken') { }

    getToken(): string | null {
        const match = document.cookie.match(new RegExp(`(^| )${this.cookieName}=([^;]+)`));
        return match ? match[2] : null;
    }

    setToken(token: string): void {
        document.cookie = `${this.cookieName}=${token}; path=/; secure; samesite=strict`;
    }

    clearToken(): void {
        document.cookie = `${this.cookieName}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    }
}

// Use custom implementations
const apiClientWithCustomDeps = new ApiClient({
    httpClient: new AxiosHttpClient(customAxiosInstance),
    tokenStorage: new CookieTokenStorage(),
    logger: new CustomLogger(),
    requestInterceptors: [
        new AuthRequestInterceptor(new CookieTokenStorage()),
        new LoggingRequestInterceptor(new CustomLogger())
    ],
    responseInterceptors: [
        new ErrorHandlingResponseInterceptor(new CookieTokenStorage(), new CustomLogger())
    ]
});