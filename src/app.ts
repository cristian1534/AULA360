import express from "express";
import cors from "cors";

import userRoutes from "./user/infrastructure/routes/user.routes";
import schoolRoutes from "./school/infrastructure/routes/school.routes";
import studentRoutes from "./student/infrastructure/routes/student.routes";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users", userRoutes);
app.use("/schools", schoolRoutes);
app.use("/students", studentRoutes);

app.get("/", (_, res) => {
  res.send(`
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Aula360</title> <!-- spell-check-ignore -->
                <style>
                    body {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        margin: 0;
                        background-color: #f3f4f6;
                        font-family: 'Arial', sans-serif;
                    }
                    h1 {
                        color: #2563EB;
                    }
                </style>
            </head>
            <body>
                <h1>Aula360 Running!</h1> <!-- spell-check-ignore -->
            </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
