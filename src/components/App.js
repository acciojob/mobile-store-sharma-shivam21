import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';
import ProductList from './ProductList';
import ProductDetails from './ProductDetails';
import AdminPanel from './AdminPanel';

const products = [
  {
    id: 1,
    name: 'iPhone 14',
    price: 999,
    description: 'Latest Apple phone.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.fZwlRpnbRfh4bXgY9xLTPgHaKI?pid=Api&P=0&h=180',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S21',
    price: 899,
    description: 'Flagship Samsung phone.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.YknO_mCdceUfDPIcP5bEAQHaJF?pid=Api&P=0&h=180',
  },
];

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | <Link to="/admin">Admin Panel</Link>
      </nav>

      <Switch>
        <Route
          exact
          path="/"
          render={(props) => <ProductList {...props} products={products} />}
        />
        <Route
          path="/products/:id"
          render={(props) => <ProductDetails {...props} products={products} />}
        />
        <Route path="/admin" component={AdminPanel} />
      </Switch>
    </Router>
  );
}

export default App;
