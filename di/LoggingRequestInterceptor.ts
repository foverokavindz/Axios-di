/**
 * Logging Request Interceptor
 */
export class LoggingRequestInterceptor implements IRequestInterceptor {
    constructor(private logger: ILogger) { }

    onRequest(config: any): any {
        this.logger.log('📤 Request:', config.method?.toUpperCase(), config.url);
        return config;
    }

    onRequestError(error: any): any {
        this.logger.error('❌ Request Error:', error);
        return Promise.reject(error);
    }
}