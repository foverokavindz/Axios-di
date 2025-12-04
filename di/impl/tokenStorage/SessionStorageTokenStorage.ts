import { ITokenStorage } from "./ITokenStorage";

/**
 * SessionStorage Token Storage Implementation
 */
export class SessionStorageTokenStorage implements ITokenStorage {
    constructor(private key: string = 'authToken') { }

    getToken(): string | null {
        return sessionStorage.getItem(this.key);
    }

    setToken(token: string): void {
        sessionStorage.setItem(this.key, token);
    }

    clearToken(): void {
        sessionStorage.removeItem(this.key);
    }
}