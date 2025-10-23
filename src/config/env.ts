import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

type NodeEnvironment = 'development' | 'test' | 'production';

interface EnvConfig {
  port: number;
  nodeEnv: NodeEnvironment;
  jwtSecret: string;
  databaseUrl: string;
}

const requiredVariables: string[] = ['JWT_SECRET', 'DATABASE_URL'];

const ensureRequiredVariables = (): void => {
  const missing = requiredVariables.filter((name) => !process.env[name]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
        'Please ensure all required variables are set in your environment.'
    );
  }
};

const parsePort = (value: string | undefined): number => {
  const parsed = Number(value ?? '3000');
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error('PORT must be a positive integer value.');
  }
  return parsed;
};

const resolveNodeEnv = (value: string | undefined): NodeEnvironment => {
  const nodeEnv = (value ?? 'development').toLowerCase();
  if (!['development', 'test', 'production'].includes(nodeEnv)) {
    throw new Error('NODE_ENV must be one of: development, test, production.');
  }
  return nodeEnv as NodeEnvironment;
};

const loadConfig = (): EnvConfig => {
  ensureRequiredVariables();

  return {
    port: parsePort(process.env.PORT),
    nodeEnv: resolveNodeEnv(process.env.NODE_ENV),
    jwtSecret: process.env.JWT_SECRET as string,
    databaseUrl: process.env.DATABASE_URL as string,
  };
};

export const config: EnvConfig = loadConfig();

export default config;
