import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68c6cffa174a0d6e29f85778", 
  requiresAuth: true // Ensure authentication is required for all operations
});
