/**
 * Request Interceptor interface
 */
export interface IRequestInterceptor {
    onRequest(config: any): any;
    onRequestError(error: any): any;
}