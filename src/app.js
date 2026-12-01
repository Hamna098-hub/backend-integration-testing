
import express from "express";

export default function createApp(AppDataSource) {

    const app = express();

    app.use(express.json());

    app.get("/", (req, res) => {
        res.send("Server is running");
    });

    const userRepository = AppDataSource.getRepository("User");

    // POST /users - Create a new user
    app.post("/users", async (req, res) => {
        try {
            const { name, email, age } = req.body;

            const newUser = userRepository.create({
                name,
                email,
                age
            });

            const savedUser = await userRepository.save(newUser);

            return res.status(201).json(savedUser);

        } catch (error) {

            return res.status(500).json({
                message: "Error creating user",
                error: error.message
            });
        }
    });

    // GET /users - Get all users
    app.get("/users", async (req, res) => {
        try {

            const users = await userRepository.find();

            return res.status(200).json(users);

        } catch (error) {

            return res.status(500).json({
                message: "Error fetching users",
                error: error.message
            });
        }
    });

    // GET /users/email/:email
    app.get("/users/email/:email", async (req, res) => {
        try {

            const user = await userRepository.findOneBy({
                email: req.params.email
            });

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            return res.status(200).json(user);

        } catch (error) {

            return res.status(500).json({
                message: "Failed to find user",
                error: error.message
            });
        }
    });

    return app;
}
