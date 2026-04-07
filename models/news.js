import db from "../config/db.js";

export const findAll = async () => {
  const [rows] = await db.query("SELECT * FROM news");
  return rows;
};

export const findById = async (id) => {
  const [rows] = await db.query("SELECT * FROM news WHERE id = ?", [id]);
  return rows[0];
};

export const deleteById = async (id) => {
  await db.query("DELETE FROM news WHERE id = ?", [id]);
};

export const updateById = async (id, { title, content }) => {
  const updates = [];
  const values = [];

  // 动态构建字段
  if (title !== undefined) {
    updates.push("title = ?");
    values.push(title);
  }

  if (content !== undefined) {
    updates.push("content = ?");
    values.push(content);
  }

  // ❗ 防止没有更新字段
  if (updates.length === 0) {
    throw new Error("没有可更新的字段");
  }

  // 拼接 SQL
  const sql = `
  UPDATE news
  SET ${updates.join(", ")}
  WHERE id = ?
`;

  values.push(id);

  const res = await db.query(sql, values);

  console.log(res);
};

export const create = async ({ title, content, authorId }) => {
  const [result] = await db.query(
    "INSERT INTO news (title, content, author_id) VALUES (?, ?, ?)",
    [title, content, authorId],
  );

  return result;
};
