import { ILogger } from "./ILogger";

/**
 * Silent Logger (for production)
 */
export class SilentLogger implements ILogger {
    log(): void { }
    error(): void { }
    warn(): void { }
}
