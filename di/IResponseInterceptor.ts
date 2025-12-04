/**
 * Response Interceptor interface
 */
export interface IResponseInterceptor {
    onResponse(response: any): any;
    onResponseError(error: any): Promise<any>;
}