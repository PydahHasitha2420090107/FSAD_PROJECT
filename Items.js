import { useEffect, useState } from "react";
import axios from "axios";

function Items() {

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [category, setCategory] = useState("ALL");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    axios.get("http://localhost:8081/api/items", {
      withCredentials: true
    }).then(res => setItems(res.data));
  };

  const borrowItem = (id) => {
    axios.post(`http://localhost:8081/api/items/borrow/${id}`, {}, {
      withCredentials: true
    }).then(fetchItems);
  };

  const returnItem = (id) => {
    axios.post(`http://localhost:8081/api/items/return/${id}`, {}, {
      withCredentials: true
    }).then(fetchItems);
  };

  const filtered = items
    .filter(i => i.name.toLowerCase().includes(search.toLowerCase()))
    .filter(i => status === "ALL" || i.status === status)
    .filter(i => category === "ALL" || i.category === category);

  return (
    <div>
      <h2>Items</h2>

      <div className="filters">
        <input placeholder="Search..." onChange={e => setSearch(e.target.value)} />

        <select onChange={e => setStatus(e.target.value)}>
          <option value="ALL">All Status</option>
          <option value="AVAILABLE">Available</option>
          <option value="BORROWED">Borrowed</option>
        </select>

        <select onChange={e => setCategory(e.target.value)}>
          <option value="ALL">All Categories</option>
          <option value="GADGETS">Gadgets</option>
          <option value="HOUSEHOLD">Household</option>
          <option value="BOOKS">Books</option>
          <option value="OTHER">Other</option>
        </select>
      </div>

      <div className="items-grid">
        {filtered.map(item => (
          <div className="item-card" key={item.id}>
            <h5>{item.name}</h5>
            <p>Status: {item.status}</p>
            <p>Usage: {item.usageCount}</p>
            <p>Category: {item.category}</p>
            <p>Owner: {item.owner?.name}</p>
            <p>Borrower: {item.borrower?.name || "None"}</p>

            {item.status === "AVAILABLE" ? (
              <button className="btn-warning" onClick={() => borrowItem(item.id)}>Borrow</button>
            ) : (
              <button className="btn-success" onClick={() => returnItem(item.id)}>Return</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Items;