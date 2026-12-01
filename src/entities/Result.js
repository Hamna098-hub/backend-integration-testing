
import { EntitySchema } from "typeorm";

const Result = new EntitySchema({
    name: "Result",
    tableName: "result",

    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true
        },
        student_name: {
            type: "varchar"
        },
        subject: {
            type: "varchar"
        },
        marks: {
            type: "int"
        },
        grade: {
            type: "varchar"
        }
    }
});

export default Result;