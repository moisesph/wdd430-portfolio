import { sql } from "@vercel/postgres";

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const { rows } = await sql<User>`
    SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = ${email}
  `;

  return rows[0];
}