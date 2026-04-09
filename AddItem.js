import { useState, useEffect } from "react";
import axios from "axios";

function AddItem() {

    const [itemName, setItemName] = useState("");
    const [desc, setDesc] = useState("");
    const [owner, setOwner] = useState("");
    const [category, setCategory] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8081/api/auth/user", {
            withCredentials: true
        }).then(res => {
            if (res.data) {
                setOwner(res.data.name);
            }
        });
    }, []);

    const addItem = () => {

        if (!itemName || !category) {
            alert("Please fill all required fields");
            return;
        }

        axios.post(
            "http://localhost:8081/api/items",
            {
                name: itemName,
                description: desc,
                category: category
            },
            { withCredentials: true }
        )
        .then(() => {
            window.location.href = "/items";
        })
        .catch(err => {
            console.log(err);
            alert("Error adding item");
        });
    };

    return (
    <div className="layout">


        <div className="main-content">

            <div className="add-container">

                <div className="add-card">
                    <h2>Add Item</h2>

                    <label>Owner</label>
                    <input value={owner} disabled />

                    <label>Item Name</label>
                    <input
                        placeholder="Enter Item Name"
                        onChange={e => setItemName(e.target.value)}
                    />

                    <label>Description</label>
                    <input
                        placeholder="Enter Description"
                        onChange={e => setDesc(e.target.value)}
                    />

                    <label>Category</label>
                    <select onChange={e => setCategory(e.target.value)}>
                        <option value="">Select Category</option>
                        <option value="GADGETS">Gadgets</option>
                        <option value="HOUSEHOLD">Household</option>
                        <option value="BOOKS">Books</option>
                        <option value="OTHERS">Others</option>
                    </select>

                    <button onClick={addItem}>
                        Add Item
                    </button>

                </div>

            </div>

        </div>
    </div>
);
}

export default AddItem;