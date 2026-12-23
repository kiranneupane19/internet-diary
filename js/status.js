const response = (code) => {
  if (code === 200) return "Request completed successfully.";
  else if (code === 301) return "Resource has permanently moved.";
  else if (code === 401) return "Authentication is required or invalid.";
  else if (code === 403) return "Server refuses to allow access.";
  else if (code === 404) return "Requested resource was not found.";
  else {
    return "ERROR: Something went wrong!";
  }
};

console.log(response(404));
