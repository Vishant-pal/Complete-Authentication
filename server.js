

import "dotenv/config";
import app from "./app/app.js";

const PORT = process.env.PORT

const start = () => {
    try {
        const server = app.listen(PORT, () => {
            console.log(`App is listening on port: ${PORT}`)
        })
    } catch (error) {
        console.log("Error to start server:", error)
    }
}


start()