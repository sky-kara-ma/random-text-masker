export class AppError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'AppError';
  }
}

export class ValueError extends AppError {
  constructor(message?: string, options?: ErrorOptions) {
    const finalMessage = message ?? 'A value error occurred';
    super(finalMessage, options);
    this.name = 'ValueError';
  }
}
