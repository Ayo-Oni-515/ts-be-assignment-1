import dotenv from "dotenv";

import app from "./app.js";

dotenv.config({
    path: './.env'
})


const startServer = async () => {
    try {
        app.listen(process.env.PORT || 9000, () => {
            console.log(`Server is runing on port: ${process.env.PORT}`);
        });
    } catch (error) {
        console.log('Application startup failed!', error);
    }
};

startServer();