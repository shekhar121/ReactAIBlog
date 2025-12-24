function Blogs({ blogs }) {
  return (
    <div className="row row-cols-1 row-cols-md-3 g-3">
        {blogs.map((blog) => (
        <div className="col" key={blog.id}>
          <div className="card shadow-sm">
                <svg
                  aria-label="Placeholder: Thumbnail"
                  className="bd-placeholder-img card-img-top"
                  height="75"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  width="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>{blog.title}</title>
                  <rect width="100%" height="100%" fill="#55595c"></rect>
                  <text x="50%" y="50%" fill="#eceeef" dy=".3em">
                    {blog.title}
                  </text>
                </svg>
                <div className="card-body">
                  <p className="card-text">
                    {blog.body.slice(0, 100)}...
                  </p>
                  <div
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div className="btn-group">
                      <a className="btn btn-sm btn-outline-secondary" href={`/blogs/${blog.id}`}>View</a>
                      <a className="btn btn-sm btn-outline-secondary" href={`/blogs/${blog.id}/edit`}>Edit</a>
                    </div>
                         <small className="text-body-secondary">Author: {blog.author}</small>
                  </div>
                </div>
            </div>
        </div>
        ))}
    </div>
  )
}

export default Blogs