import { IStudentEntity } from "../../domain/student.entity";
import { IStudentRepository } from "../../domain/student.repository";
import { clientGenerator } from "../../../user/utils/pgPoolConector";
import { v4 as uuidGenerator } from "uuid";

export class PGRepository implements IStudentRepository {
  async create(student: IStudentEntity): Promise<any> {
    try {
      const client = await clientGenerator();
      const uuid = uuidGenerator();
      const query =
        "INSERT INTO students (uuid, name, grade, classroom, school_id, dni) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, uuid, name";
      const values = [uuid, student.name, student.grade, student.classroom, student.school_id, student.dni];
      const res = await client.query(query, values);
      
      client.release();
      return res.rows[0];
    } catch (error) {
      throw new Error(`Error creating student: ${(error as Error).message}`);
    }
  }
}
