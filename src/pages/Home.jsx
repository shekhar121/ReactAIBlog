import useFetch from "./useFetch"
import Blogs from "./Blogs"

function Home() {
  const { data: blogs, isPending, error } = useFetch('http://localhost:3001/blogs');
  return (
    <div>
      <h1>All Blogs</h1>
      {error && <div>{error}</div>}
      {isPending && <div>Loading...</div>}
      {blogs && <Blogs blogs={blogs} />}
    </div>
  )
}

export default Home