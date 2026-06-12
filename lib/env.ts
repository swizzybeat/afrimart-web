import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:8000'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

const envResult = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NODE_ENV: process.env.NODE_ENV,
});

if (!envResult.success) {
  console.error('❌ Invalid environment variables:', envResult.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables');
}

export const env = envResult.data;
