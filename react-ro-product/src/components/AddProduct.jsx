import { useState } from "react";
import { addProduct } from "../api/api";

const AddProduct = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newProduct = {
            // json-server creates IDs automatically, so we don't need 'id'
            product: name,
            price: Number(price),
            category: category
        };

        try {
            await addProduct(newProduct);
            alert(`Success! "${name}" has been added to the database.`);
            
            // Reset form
            setName('');
            setPrice('');
            setCategory('');
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <form onSubmit={handleSubmit}>
                <h1>Add New Product</h1>
                
                <div>
                    <label>Product Name: </label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        required 
                    />
                </div><br />

                <div>
                    <label>Price (Rs): </label>
                    <input 
                        type="number" 
                        value={price} 
                        onChange={(e) => setPrice(e.target.value)} 
                        required 
                    />
                </div><br />

                <div>
                    <label>Category: </label>
                    <input 
                        type="text" 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)} 
                        required 
                    />
                </div><br />

                <button type="submit">Add Product</button>
            </form>
        </div>
    );
}

export default AddProduct;