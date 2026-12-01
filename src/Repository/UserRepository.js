
export class UserRepository {
    constructor(dataSource) {
        this.repository = dataSource.getRepository("User");
    }

    async createUser(userData) {
        const user = this.repository.create(userData);
        return await this.repository.save(user);
    }

    async getAllUsers() {
        return await this.repository.find();
    }

    async updateStatus(id, status) {
        const user = await this.repository.findOneBy({
            id: Number(id)
        });

        if (!user) {
            return null;
        }

        user.status = status;

        return await this.repository.save(user);
    }
}
