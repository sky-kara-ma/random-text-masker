export interface ILogger {
  debug(message: string): void;
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;
}
export class ConsoleLogger implements ILogger {
  private readonly isProduction = import.meta.env.PROD;

  private format(level: string, message: string): string {
    const now = new Date().toLocaleTimeString();
    return `[${now}] [${level.toUpperCase()}] ${message}`;
  }

  debug(message: string): void {
    if (this.isProduction) return;
    console.debug(this.format('debug', message));
  }

  info(message: string): void {
    if (this.isProduction) return;
    console.log(this.format('info', message));
  }

  warn(message: string): void {
    if (this.isProduction) return;
    console.warn(this.format('warn', message));
  }

  error(message: string): void {
    console.error(this.format('error', message));
  }
}

export const consoleLogger = new ConsoleLogger();
