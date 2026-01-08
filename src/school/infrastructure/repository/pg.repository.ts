import { ISchoolEntity } from "../../domain/school.entity";
import { ISchoolRepository } from "../../domain/school.repository";
import { clientGenerator } from "../../../user/utils/pgPoolConector";
import { v4 as uuidGenerator } from "uuid";

export class PGRepository implements ISchoolRepository {
  async create(school: ISchoolEntity): Promise<any> {
    try {
      const client = await clientGenerator();
      school.id = uuidGenerator();
      const query =
        "INSERT INTO schools (uuid, name, address, email, phone) VALUES ($1, $2, $3, $4, $5) RETURNING id, uuid, name, email";
      const values = [school.id, school.name, school.address, school.email, school.phone];
      const res = await client.query(query, values);
      client.release();

      return res.rows[0];
    } catch (err: any) {
      console.error(err);
      if (err.code === "23505") {
        throw new Error("SCHOOL_ALREADY_EXISTS");
      }
      throw new Error("An error occurred while adding school to the database.");
    }
  }
}
