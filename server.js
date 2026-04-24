import app from "./src/app.js";
import config from "./src/config/env.js";

const { PORT } = config;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
