export const generateUser = () => {
  const timestamp = Date.now();
  return {
    username: `user_${timestamp}`,
    password: "Test@123"
  };
};