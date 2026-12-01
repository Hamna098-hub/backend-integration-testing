
export class ResultRepository {
    constructor(dataSource) {
        this.repository = dataSource.getRepository("Result");
    }

    async createResult(resultData) {
        const result = this.repository.create(resultData);
        return await this.repository.save(result);
    }

    async getAllResults() {
        return await this.repository.find();
    }

    async getResultsByStudent(studentName) {
        return await this.repository.find({
            where: {
                student_name: studentName
            }
        });
    }

    async getResultById(id) {
        return await this.repository.findOneBy({
            id: Number(id)
        });
    }

    async deleteResult(id) {
        const result = await this.repository.findOneBy({
            id: Number(id)
        });

        if (!result) {
            return null;
        }

        await this.repository.remove(result);
        return result;
    }
}
