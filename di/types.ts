/**
 * Standard API Response Types
 */
export interface ApiResponse<T = unknown> {
    success: boolean;
    data: T | null;
    message: string;
    errors?: ApiError[];
    meta?: ApiMetadata;
    statusCode: number;
    timestamp: string;
}

export interface ApiError {
    code: string;
    message: string;
    field?: string;
    details?: Record<string, unknown>;
}

export interface ApiMetadata {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    hasNext?: boolean;
    hasPrev?: boolean;
    duration?: number;
    version?: string;
}

/**
 * API Client Configuration
 */
export interface ApiClientConfig {
    httpClient: IHttpClient;
    tokenStorage: ITokenStorage;
    logger: ILogger;
    requestInterceptors?: IRequestInterceptor[];
    responseInterceptors?: IResponseInterceptor[];
}