import { useParams } from "react-router-dom";
import useFetch from "./hooks/useFetch";

const BlogDetails = () => {
  const { id } = useParams();
  const {
    data: blog,
    error,
    isPending,
  } = useFetch("http://localhost:8000/blogs/" + id);
  return (
    <div className="blog-details">
      {isPending && <h2>Loading...</h2>}
      {error && <div>{error}</div>}
      {blog && (
        <div>
          <h1>{blog.title}</h1>
          <p>Written by {blog.author}</p>
          <div>{blog.body}</div>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
