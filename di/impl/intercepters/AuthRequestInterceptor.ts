/**
 * Auth Request Interceptor
 */
export class AuthRequestInterceptor implements IRequestInterceptor {
    constructor(private tokenStorage: ITokenStorage) { }

    onRequest(config: any): any {
        const token = this.tokenStorage.getToken();
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }

    onRequestError(error: any): any {
        return Promise.reject(error);
    }
}