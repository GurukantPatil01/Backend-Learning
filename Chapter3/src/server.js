import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 8383;

// ✅ Get the directory name of the current module file
const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);

//miiddleware
app.use(express.json());

// ✅ Serves static files from the public directory
app.use(express.static(path.join(__dirname, "../public")));

// ✅ Serving HTML file from public directory
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});