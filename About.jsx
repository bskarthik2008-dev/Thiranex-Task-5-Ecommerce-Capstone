import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle('About');
  return (
    <div className="container page prose">
      <h1>About NovaCart</h1>
      <p>
        NovaCart is a product catalog built as the capstone of a web development internship at Thiranex EduTech LLP.
        It shows how a modern single-page application is organised: routing, reusable components, shared state,
        API calls and browser storage.
      </p>

      <h2>What you can do</h2>
      <ul>
        <li>Browse products, search by name, filter by category and sort the results.</li>
        <li>Open a product to see its pictures, details and reviews.</li>
        <li>Add products to a cart and change their quantities.</li>
        <li>Save favourites to a wishlist.</li>
      </ul>

      <h2>Honest notes</h2>
      <ul>
        <li>The products are <strong>sample data</strong> from the public <a href="https://dummyjson.com/">DummyJSON</a> API. They are not real items for sale.</li>
        <li>There is <strong>no checkout, payment or user account</strong>. Nothing can be bought.</li>
        <li>Your cart and wishlist are saved only in this browser (localStorage). They are never sent anywhere.</li>
      </ul>

      <h2>Built with</h2>
      <p>React, Vite, React Router, plain CSS and the Fetch API.</p>
      <p><Link to="/products" className="btn btn-primary">Start browsing</Link></p>
    </div>
  );
}
