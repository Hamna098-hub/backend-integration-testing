import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUsersAndResults1792510444050 implements MigrationInterface {
    name = 'CreateUsersAndResults1792510444050'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "results" ("id" SERIAL NOT NULL, "student_name" character varying NOT NULL, "subject" character varying NOT NULL, "marks" integer NOT NULL, "grade" character varying NOT NULL, CONSTRAINT "PK_e8f2a9191c61c15b627c117a678" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "results"`);
    }

}
