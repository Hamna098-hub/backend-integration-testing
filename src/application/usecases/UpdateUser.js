export class UpdateUserStatus {

    constructor(UserRepository) {
        this.UserRepository = UserRepository;
    }

    async execute(id) {

        return await this.UserRepository.updateStatus(
            id,
            "Completed"
        );
    }
}