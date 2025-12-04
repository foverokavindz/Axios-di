import { ITokenStorage } from "./ITokenStorage";

export class LocalStorageTokenStorage implements ITokenStorage {
    constructor(private key: string = 'authToken') { }

    getToken(): string | null {
        return localStorage.getItem(this.key);
    }

    setToken(token: string): void {
        localStorage.setItem(this.key, token);
    }

    clearToken(): void {
        localStorage.removeItem(this.key);
    }
}