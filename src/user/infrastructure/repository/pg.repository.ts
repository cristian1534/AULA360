import { IAuthEntity, IParentEntity } from "../../domain/user.entity";
import { IUserRepository } from "../../domain/user.repository";
import { clientGenerator } from "../../utils/pgPoolConector";
import { v4 as uuidGenerator } from "uuid";

export class PGRepository implements IUserRepository {
  async create(user: IParentEntity): Promise<any> {
    try {
      const client = await clientGenerator();
      user.id = uuidGenerator();
      const query = `
        INSERT INTO users (uuid, name, email, password, role, school_id) 
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, uuid, role, school_id,
          (SELECT json_agg(s) FROM students s WHERE s.school_id = $6) AS students
      `;
      const values = [user.id, user.name, user.email, user.password, user.role, user.school_id];
      const res = await client.query(query, values);
      client.release();

      return res.rows[0];
    } catch (err: any) {
      console.error(err);
      if (err.code === "23505") {
        throw new Error("EMAIL_ALREADY_EXISTS");
      }
      throw new Error("An error occurred while adding user to the database.");
    }
  }

  async logIn(auth: IAuthEntity): Promise<IParentEntity | null> {
    try {
      const client = await clientGenerator();
      const query = "SELECT * FROM users WHERE email = $1";
      const values = [auth.email];
      const res = await client.query(query, values);
      client.release();
      return res.rows[0];
    } catch (err:any) {
      console.error(err);
      throw new Error(
        "An error occurred while retrieving user from the database."
      );
    }
  }
}
