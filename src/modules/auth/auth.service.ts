import { pool } from "../../config/db";
import config from "../../config";

const register = async (
  name: string,
  email: string,
  password: string,
  role: string,
) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, email, password, role],
  );
  return result.rows[0];
};

const login = async (email: string, password: string) => {
  const result = await pool.query(
    `SELECT email, password FROM users WHERE email = $1 AND password = $2`,
    [email, password],
  );
  return result.rows[0];
};

export const authServices = {
  register,
  login,
};
