import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import path from "path"

const __dirname = path.resolve();

app.use(express.static(path.join(__dirname,"/frontend/dist")));
app.get("*",(req,res)=>{
  res.sendFile(path.join(__dirname,"/frontend/dist/index.html"));
})
createRoot(document.getElementById("root")!).render(<App />);

