export const handler = async () => {
  const response = {
    statusCode: 200,
    body: JSON.stringify({ message: "Hello, how are you?" }),
  };

  console.log(response);

  return response;
};
