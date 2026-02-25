import { pool } from "../../config/db";

const getAllMenus = async () => {
  const result = await pool.query(`SELECT * FROM menus`);
  return result.rows;
};

const createMenu = async (menuData: Record<string, any>) => {
  const { provider_id, name, description, price } = menuData;
  const result = await pool.query(
    `INSERT INTO menus (provider_id, name, description, price) VALUES ($1, $2, $3, $4) RETURNING *`,
    [provider_id, name, description || null, price],
  );
  return result.rows[0];
};

const getMenuById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM menus WHERE id = $1`, [id]);
  return result.rows[0];
};

// const updateMenu = async (id: number, menuData: Record<string, any>) => {
export const menuServices = {
  getAllMenus,
  createMenu,
  getMenuById,
};
