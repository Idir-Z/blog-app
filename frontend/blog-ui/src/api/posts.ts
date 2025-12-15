import api from './axios';

export const getPosts = async () => {
  const res = await api.get('/posts');
  return res.data;
};

export const createPost = async (title: string, content: string) => {
  await api.post('/posts', { title, content });
};

export const getMyPosts = async () => {
    const res = await api.get('/posts/me');
    return res.data;
};
