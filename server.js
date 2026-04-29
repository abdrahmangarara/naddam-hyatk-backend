import app from "./src/app.js";
import { PORT } from "./src/config/env.js";

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
