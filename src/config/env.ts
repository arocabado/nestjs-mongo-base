function getEnvVar(name: string, defaultValue?: string): string {
  const value = process.env[name] ?? defaultValue;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  PORT: Number(getEnvVar('PORT', '3000')),
  MONGODB_URI: getEnvVar('MONGODB_URI'),
};
