import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export interface EnvCredentials {
  email: string;
  password: string;
}

export function getEnvCredentials(): EnvCredentials {
  const email = process.env.EMAIL || '';
  const password = process.env.PASSWORD || '';

  if (!email || !password) {
    throw new Error('EMAIL and PASSWORD environment variables must be set in .env file');
  }

  return {
    email,
    password,
  };
}

// Export individual variables for direct use
export const EMAIL = process.env.EMAIL || '';
export const PASSWORD = process.env.PASSWORD || '';