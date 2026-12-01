export class GetUsers {

    constructor(UserRepository) {
        this.UserRepository = UserRepository;
    }

    async execute() {
        return await this.UserRepository.getAllUsers();
    }
}