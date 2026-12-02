import { useState } from "react"
import { useDebounce } from "./useDebounce.jsx"
import { useFetch } from "./useFetch.jsx"
import ProductList from "./ProductList.jsx";
function App() {
  const [text, setText] = useState("")
  const debounceValue = useDebounce(text, 500)
  const debounceValueCode = encodeURIComponent(debounceValue.trim())
  const url = debounceValueCode ? `https://dummyjson.com/products/search?q=${debounceValueCode}` : `https://dummyjson.com/products?limit=10`
  const fetchValue = useFetch(url)
  return (
    <>
      <input value={text} className="search-input" onChange={(event) => { setText(event.target.value); }} placeholder="Nhập thoải mái"></input>
      <ProductList data={fetchValue.data} loading={fetchValue.loading} error={fetchValue.error} />
    </>)
}

export default App
