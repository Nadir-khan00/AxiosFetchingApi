import axios from "axios";
const Api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// get method to fetch posts
export const postData = () => {
  return Api.get("/posts");
};

// delete method to remove a post
export const deletePost = (id) => {
  return Api.delete(`/posts/${id}`);
};

// post method to add a new post
export const addPost = (post) => {
  return Api.post("/posts", post);
};

// put method to update a post (not used in the current code)
export const updatePost = (id, post) => {
  return Api.put(`/posts/${id}`, post);
};
