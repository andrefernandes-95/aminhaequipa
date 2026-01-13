export const AppConstants = {
  API_URL: process.env.API_URL ?? `http://localhost:5005`,
  JWT_SECRET: process.env.JWT_SECRET ?? 'secret',
};
