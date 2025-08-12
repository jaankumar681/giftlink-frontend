fetch("https://your-api-endpoint.com/login", {
  method: "POST", // or GET/PUT depending on API
  headers: {
    "Content-Type": "application/json",   // This is the "content-type" attribute
    "Authorization": "Bearer your_token_here" // This is the "Authorization" attribute
  },
  body: JSON.stringify({
    email: "example@example.com",
    password: "password123"
  })
})
.then(response => response.json())
.then(data => {
  console.log(data);
})
.catch(error => {
  console.error("Error:", error);
});
