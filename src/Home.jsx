import { useEffect, useState } from "react";
import BlogList from "./BlogList";
import useFetch from "./hooks/useFetch";

const Home = () => {
  const { data: blogs, error, isPending } = useFetch("http://localhost:8000/blogs");

  const handleDelete = (id) => {
    const newBlogs = blogs.filter((blog) => blog.id !== id);
    setBlogs(newBlogs);
  };

  return (
    <div className="home">
      {error && <h2>{error}</h2>}
      {isPending && <h1>Loading...</h1>}
      {blogs && (
        <BlogList
          blogs={blogs}
          title="All Blogs!"
          handleDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Home;
