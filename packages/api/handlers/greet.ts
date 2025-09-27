export const handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Hello, I'm fine thank you." }),
  };
};
