import React, { useState } from 'react';

const AdminPanel = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'iPhone 14', price: 999, description: 'Latest Apple phone.', image: 'https://via.placeholder.com/100' },
    { id: 2, name: 'Samsung Galaxy S21', price: 899, description: 'Flagship Samsung phone.', image: 'https://via.placeholder.com/100' },
    // Add more initial products if needed
  ]);

  const [form, setForm] = useState({ name: '', price: '', description: '', image: '' });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = () => {
    const newProduct = { ...form, id: Date.now(), price: parseFloat(form.price) };
    setProducts([...products, newProduct]);
    setForm({ name: '', price: '', description: '', image: '' });
  };

  const handleDelete = (id) => setProducts(products.filter((p) => p.id !== id));

  const handleEdit = (id) => {
    const product = products.find((p) => p.id === id);
    setForm(product);
    setEditId(id);
  };

  const handleUpdate = () => {
    setProducts(products.map((p) => (p.id === editId ? { ...form, id: editId } : p)));
    setForm({ name: '', price: '', description: '', image: '' });
    setEditId(null);
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <div>
        <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input className="form-control" name="price" value={form.price} onChange={handleChange} placeholder="Price" />
        <input className="form-control" name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <input className="form-control" name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
        <button onClick={editId ? handleUpdate : handleAdd}>{editId ? 'Update' : 'Add'}</button>
      </div>

      {products.map((product, index) => (
        <div key={product.id}>
          <p>{product.name} - ${product.price}</p>
          <button className="float-right" onClick={() => handleEdit(product.id)}>Edit</button>
          <button className="float-right" onClick={() => handleDelete(product.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AdminPanel;
