import { pool } from "../../config/db";

const createOrder = async (orderData: Record<string, any>) => {
  const { customer_id, provider_id, menu_id, quantity } = orderData;
  const result = await pool.query(
    `INSERT INTO orders (customer_id, provider_id, menu_id, quantity) VALUES ($1, $2, $3, $4) RETURNING *`,
    [customer_id, provider_id, menu_id, quantity],
  );
  return result.rows[0];
};

const getOrdersByCustomerId = async (customer_id: number) => {
  const result = await pool.query(
    `SELECT * FROM orders WHERE customer_id = $1`,
    [customer_id],
  );
  return result.rows;
};

const getOrdersByProviderId = async (provider_id: number) => {
  const result = await pool.query(
    `SELECT * FROM orders WHERE provider_id = $1`,
    [provider_id],
  );
  return result.rows;
};

export const orderServices = {
  createOrder,
  getOrdersByCustomerId,
  getOrdersByProviderId,
};
