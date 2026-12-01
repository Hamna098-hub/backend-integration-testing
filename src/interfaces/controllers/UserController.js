export class UserController {

    constructor(createUser, getUser, updateUserStatus) {
        this.createUser = createUser;
        this.getUser = getUser;
        this.updateUserStatus = updateUserStatus;
    }

    create = async (req, res) => {

        try {

            const { title, description } = req.body;

            if (!title || !description) {
                return res.status(400).json({
                    message: "Title and description are required"
                });
            }

            const task = await this.createUser.execute(
                title,
                description
            );

            return res.status(201).json({
                message: "User created successfully",
                user: user
            });

        } catch (error) {

            return res.status(500).json({
                message: "Failed to create task",
                error: error.message
            });
        }
    };


    getAll = async (req, res) => {

        try {

            const users = await this.getUsers.execute();

            return res.status(200).json(users);

        } catch (error) {

            return res.status(500).json({
                message: "Failed to retrieve tasks",
                error: error.message
            });
        }
    };


    updateStatus = async (req, res) => {

        try {

            const { id } = req.params;

            const user = await this.updateUserStatus.execute(id);

            if (!user) {
                return res.status(404).json({
                    message: "Task not found"
                });
            }

            return res.status(200).json({
                message: "Task status updated to Completed",
                user: user
            });

        } catch (error) {

            return res.status(500).json({
                message: "Failed to update task status",
                error: error.message
            });
        }
    };
}