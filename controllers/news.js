import * as newsService from "../services/news.js";

export const getNewsList = async (req, res) => {
  try {
    const data = await newsService.list();
    res.json({ success: true, data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getNewsDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await newsService.detail(id);
    res.json({ success: true, data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const createNews = async (req, res) => {
  try {
    console.log(req);
    const { title, content } = req.body;

    if (!title || !content) {
      throw new Error("标题和内容不能为空");
    }

    const data = await newsService.create({
      title,
      content,
      authorId: req.user.id,
    });
    res.json({ success: true, data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await newsService.deleteNews(id);
    res.json({ success: true, data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const data = await newsService.update(id, { title, content });
    res.json({ success: true, data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
