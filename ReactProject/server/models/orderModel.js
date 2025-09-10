const { pool } = require('../config/db');

const createOrder = async (orderData) => {
  const {
    userId, name, address, city, state, country,
    pincode, cardNumber, expiryDate, cvv, totalAmount,
    items
  } = orderData;

  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    const [orderResult] = await conn.query(
      `INSERT INTO orders (
        user_id, name, address, city, state, country,
        pincode, card_number, expiry_date, cvv, total_amount
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, name, address, city, state, country,
       pincode, cardNumber, expiryDate, cvv, totalAmount]
    );

    const orderId = orderResult.insertId;

    for (const item of items) {
      await conn.query(
        `INSERT INTO order_items (order_id, book_id, quantity)
         VALUES (?, ?, ?)`,
        [orderId, item.bookId, item.quantity]
      );
    }

    await conn.commit();
    return { insertId: orderId };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

const insertOrderItem=async (orderId,bookId,quantity)=>{
    const sql=`
    insert into order_items(order_id,book_id,quantity)
    values(?,?,?)
    `;
    return await pool.query(sql,[orderId,bookId,quantity]);
  };

const getOrdersByUser = async (userId) => {
  const [rows] = await pool.query(
    `SELECT o.id as order_id, o.total_amount, o.created_at,
            b.title, oi.quantity
     FROM orders o
     JOIN order_items oi ON o.id = oi.order_id
     JOIN books b ON oi.book_id = b.id
     WHERE o.user_id = ?
     ORDER BY o.created_at DESC`,
    [userId]
  );

  const ordersMap = {};

  for (const row of rows) {
    if (!ordersMap[row.order_id]) {
      ordersMap[row.order_id] = {
        order_id: row.order_id,
        total_amount: row.total_amount,
        created_at: row.created_at,
        books: []
      };
    }

    ordersMap[row.order_id].books.push({
      title: row.title,
      quantity: row.quantity
    });
  }

  return Object.values(ordersMap);
};



module.exports = {
  createOrder,
  getOrdersByUser,
  insertOrderItem
};