import { BrowserRouter, Routes, Route} from "react-router-dom"
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Header from "./pages/Header.jsx"
import Footer from "./pages/Footer.jsx"
import NotFound from "./pages/NotFound.jsx"
import BlogDetails from "./pages/BlogDetails.jsx"
import CreateBlog from "./pages/CreateBlog.jsx"
function App() {

  return (
    <div className="container-fluid">
      <BrowserRouter>
      <div className="container">
        <Header />
      </div>
      <main>
        <div className="album py-5 bg-body-tertiary">
          <div className="container shadow rounded  border border-secondary-subtle p-5">

          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="/blogs/create" element={<CreateBlog />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
          </div>
        </div>
      </main>

        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
