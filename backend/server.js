import express from 'express'
const app = express();

const PORT = process.env.PORT;
const ID = process.env.ID;

app.get("/", (req, res) => {
  res.json({
    server: ID,
    handledAt: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Backend ${ID} running on port ${PORT}`);
});
