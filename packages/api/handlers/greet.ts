export const handler = async () => {
  const response = {
    statusCode: 200,
    body: JSON.stringify({ message: "Hello, what is your name??" }),
  };

  console.log(response);

  return response;
};
