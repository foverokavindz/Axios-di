/**
 * Token Storage interface
 * Abstract away storage implementation (localStorage, sessionStorage, cookies, etc.)
 */
export interface ITokenStorage {
    getToken(): string | null;
    setToken(token: string): void;
    clearToken(): void;
}