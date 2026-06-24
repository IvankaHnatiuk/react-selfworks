import { useState } from "react";
import useFetch from "./hooks/useFetch"
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [url, setUrl] = useState();
  const data = useFetch(url, url);

  

  return (
    <>
    <Navbar />
    <h1 className="mt-20 p-6">Titles</h1>
    <div className="flex gap-4 mb-6">
      <button className="px-4 py-2 bg-lime-200 rounded-2xl hover:bg-lime-400" onClick={()=>setUrl('https://jsonplaceholder.typicode.com/posts')}>Posts</button>
      <button className="px-4 py-2 bg-amber-200 rounded-2xl hover:bg-amber-400 " onClick={()=>setUrl('https://jsonplaceholder.typicode.com/users')}>Users</button>
    </div>
    <ul className="flex flex-col gap-2">
      {data && data.map((post)=> <li key={post.id} className="p-3 border rounded shadow-sm">{post.title || post.name}</li> )}
    </ul>

    <Footer />
    </>
  )
}

export default App
