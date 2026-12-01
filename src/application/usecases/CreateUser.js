export class CreateUser {

    constructor(UserRepository) {
        this.UserRepository = UserRepository;
    }

    async execute(title, description) {

        const user = {
            title: title,
            description: description,
            status: "Pending"
        };

        return await this.UserRepository.createUser(user);
    }
}