/**
 * Error Handling Response Interceptor
 */
export class ErrorHandlingResponseInterceptor implements IResponseInterceptor {
    constructor(
        private tokenStorage: ITokenStorage,
        private logger: ILogger
    ) { }

    onResponse(response: any): any {
        this.logger.log('📥 Response:', response.status, response.config?.url);
        return response;
    }

    async onResponseError(error: AxiosError): Promise<ApiResponse<null>> {
        if (error.response) {
            const response = error.response.data as ApiResponse<null>;

            // Handle 401 - redirect to login
            if (error.response.status === 401) {
                this.tokenStorage.clearToken();
                window.location.href = '/login';
            }

            return response;
        } else if (error.request) {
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
}