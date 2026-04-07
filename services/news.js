import * as newsModel from "../models/news.js";

export const list = async () => {
  const newsList = await newsModel.findAll();

  return newsList;
};

export const create = async ({ title, content, authorId }) => {
  const result = await newsModel.create({ title, content, authorId });

  return { id: result.insertId };
};

export const detail = async (id) => {
  const news = await newsModel.findById(id);

  if (!news) {
    throw new Error("新闻不存在");
  }

  return news;
};

export const deleteNews = async (id) => {
  const news = await newsModel.findById(id);

  if (!news) {
    throw new Error("新闻不存在");
  }

  await newsModel.deleteById(id);

  return { id, message: "新闻删除成功" };
};

export const update = async (id, { title, content }) => {
  const news = await newsModel.findById(id);

  if (!news) {
    throw new Error("新闻不存在");
  }

  await newsModel.updateById(id, { title, content });

  return { id, message: "新闻更新成功" };
};
