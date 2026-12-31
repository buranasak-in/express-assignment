import express from "express";

const app = express();
const PORT = 3000;

app.get("/profiles", (req, res) => {
  res.status(200).json({
    data: {
      name: "John",
      age: 20,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});