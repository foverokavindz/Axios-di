import { ILogger } from "./ILogger";

/**
 * Console Logger Implementation
 */
export class ConsoleLogger implements ILogger {
    constructor(private enabled: boolean = true) { }

    log(message: string, ...args: any[]): void {
        if (this.enabled) {
            console.log(message, ...args);
        }
    }

    error(message: string, ...args: any[]): void {
        if (this.enabled) {
            console.error(message, ...args);
        }
    }

    warn(message: string, ...args: any[]): void {
        if (this.enabled) {
            console.warn(message, ...args);
        }
    }
}