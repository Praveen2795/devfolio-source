/**
 * Handles email subscription logic.
 * In a production environment, you would replace the simulated delay
 * with an actual API call to a service like Mailchimp, SendGrid, or ConvertKit.
 */
export const subscribeToNewsletter = async (email: string): Promise<boolean> => {
  console.log(`[Email Service] Processing subscription for: ${email}`);
  
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      // Return true to simulate success
      // In real app: return response.ok
      console.log(`[Email Service] Successfully subscribed: ${email}`);
      resolve(true);
    }, 1500);
  });
};

/**
 * Validates email format
 */
export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};