import { BrowserRouter, Routes, Route, Link, NavLink, useParams } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import CartPage from './CartPage';
import { useCart } from './context/CartContext';
import { useEffect, useState } from 'react';
import './App.css';

const products = [
  {
    id: 'romantic-edit',
    name: 'The Romantic Edit',
    category: 'NEW COLLECTION',
    price: '₹8,900',
    image: '/images/silk-editorial.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colours: ['Dusty Rose', 'Ivory', 'Midnight Navy'],
  },
  {
    id: 'evening-elegance',
    name: 'Evening Elegance',
    category: 'EVENING WEAR',
    price: '₹12,500',
    image: '/images/evening-gown.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colours: ['Midnight Navy', 'Black', 'Champagne'],
  },
  {
    id: 'maison-classic',
    name: 'The Maison Classic',
    category: 'TIMELESS STYLE',
    price: '₹6,500',
    image: '/images/ivory-handbag.jpg',
    sizes: ['ONE SIZE'],
    colours: ['Ivory', 'Tan', 'Black'],
  },
];

function Header() {
  const { totalItems } = useCart();

  return (
    <>
      <div className="announcement">
        AN EXPRESSION OF ELEGANCE · DISCOVER THE NEW COLLECTION
      </div>
      <header className="site-header">
        <Link to="/" className="brand">
          <span>FASHION CORNER</span>
          <small>THE ART OF BEING HER</small>
        </Link>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/collections">Collections</NavLink>
          <NavLink to="/her-world">Her World</NavLink>
          <NavLink to="/account">Account</NavLink>
          <NavLink to="/cart">Bag ({totalItems})</NavLink>
        </nav>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <h2>FASHION CORNER</h2>
      <p>The art of being beautifully, unapologetically you.</p>
      <div>
        <Link to="/">Home</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/her-world">Her World</Link>
        <Link to="/account">Account</Link>
      </div>
      <small>©️ 2026 Fashion Corner. An independent fashion house.</small>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <img src="/images/paris-editorial-1.jpg" alt="Fashion Corner editorial campaign" />
        <div className="hero-content">
          <span>THE NEW SEASON · 2026</span>
          <h1>Elegance is<br />an attitude.</h1>
          <p>A celebration of femininity, individuality and timeless style.</p>
          <Link className="gold-button" to="/collections">DISCOVER THE COLLECTION</Link>
        </div>
      </section>

      <section className="intro section">
        <span className="eyebrow">A WORLD OF HER OWN</span>
        <h2>Not made to follow.<br /><i>Made to be remembered.</i></h2>
        <p>
          Fashion is more than what we wear. It is how we express ourselves,
          the stories we carry and the confidence we discover along the way.
        </p>
      </section>

      <section className="section collection-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>The New Collection</h2>
          </div>
          <Link to="/collections">VIEW ALL COLLECTIONS →</Link>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <Link to={`/product/${product.id}`} className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="story-image">
          <img src="/images/atelier-tailoring.jpg" alt="The art of atelier tailoring" />
        </div>
        <div className="story-copy">
          <span className="eyebrow">THE ART OF THE MAISON</span>
          <h2>Where every detail<br /><i>has a purpose.</i></h2>
          <p>
            Inspired by European ateliers and the beauty of thoughtful design,
            Fashion Corner celebrates pieces that feel personal and enduring.
          </p>
          <Link className="text-link" to="/collections">EXPLORE OUR WORLD →</Link>
        </div>
      </section>

      <section className="her-world-banner">
        <img src="/images/paris-editorial-2.jpg" alt="Fashion and individuality" />
        <div>
          <span className="eyebrow">BEYOND THE WARDROBE</span>
          <h2>Her World.</h2>
          <p>A space for stories, inspiration and women who make their own way.</p>
          <Link className="gold-button" to="/her-world">ENTER HER WORLD</Link>
        </div>
      </section>

      <section className="journal section">
        <span className="eyebrow">NOTES FROM THE MAISON</span>
        <h2>The Fashion Journal</h2>
        <p>Ideas, inspiration and little moments of everyday elegance.</p>
      </section>
    </>
  );
}

function CataloguePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');

  const categories = ['ALL', 'NEW COLLECTION', 'EVENING WEAR', 'TIMELESS STYLE'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'ALL' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="page section">
      <span className="eyebrow">THE FASHION CORNER EDIT</span>
      <h1>Our Collections</h1>
      <p className="page-intro">
        Discover pieces chosen for a life lived with style.
      </p>

      <div className="catalogue-tools">
        <input
          type="search"
          placeholder="Search our collections..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'filter-active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <Link
            to={`/product/${product.id}`}
            className="product-card"
            key={product.id}
          >
            <img src={product.image} alt={product.name} />
            <span>{product.category}</span>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <span className="text-link">VIEW PIECE →</span>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="no-products">
          No pieces found. Try another search.
        </p>
      )}
    </main>
  );
}

function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColour, setSelectedColour] = useState('');

useEffect(() => {
  if (product) {
    setSelectedSize(product.sizes[0]);
    setSelectedColour(product.colours[0]);
  }
}, [product]);
  if (!product) {
    return <main className="page section"><h1>Piece not found</h1><Link to="/collections">Return to collections</Link></main>;
  }

  return (
    <main className="product-detail section">
      <img src={product.image} alt={product.name} />
      <div>
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <h3>{product.price}</h3>
        <div className="product-options">
  <label htmlFor="product-size">Select Size</label>
  <select
    id="product-size"
    value={selectedSize}
    onChange={(event) => setSelectedSize(event.target.value)}
  >
    {product.sizes.map((size) => (
      <option key={size} value={size}>
        {size}
      </option>
    ))}
  </select>

  <label htmlFor="product-colour">Select Colour</label>
  <select
    id="product-colour"
    value={selectedColour}
    onChange={(event) => setSelectedColour(event.target.value)}
  >
    {product.colours.map((colour) => (
      <option key={colour} value={colour}>
        {colour}
      </option>
    ))}
  </select>
</div>
        <p>A considered expression of modern femininity and timeless elegance.</p>
        <p>Product ordering will be connected in a later development stage.</p>
        <button
  className="gold-button"
  onClick={() =>
    addToCart({
  id: `${product.id}-${selectedSize}-${selectedColour}`,
  name: product.name,
  price: Number(product.price.replace(/[₹,]/g, '')),
  image: product.image,
  size: selectedSize,
  colour: selectedColour,
})
  }
>
  ADD TO BAG
</button>

<br /><br />

<Link className="text-link" to="/collections">
  CONTINUE EXPLORING →
</Link>
      </div>
    </main>
  );
}

function HerWorldPage() {
  return (
    <main className="page section her-page">
      <span className="eyebrow">MORE THAN FASHION</span>
      <h1>Welcome to Her World.</h1>
      <p className="page-intro">
        A space celebrating women's voices, creativity, confidence and individuality.
      </p>
      <img src="/images/paris-editorial-2.jpg" alt="Her World editorial" />
      <div className="her-grid">
        <article><span>01</span><h2>Daily Muse</h2><p>Little reminders to find inspiration in everyday life.</p></article>
        <article><span>02</span><h2>Her Voice</h2><p>A place for ideas, perspectives and meaningful conversations.</p></article>
        <article><span>03</span><h2>Women Who Inspire</h2><p>Stories of women creating their own paths.</p></article>
        <article><span>04</span><h2>Letters to Her</h2><p>Thoughtful words about growth, courage and self-expression.</p></article>
      </div>
    </main>
  );
}

function AccountPage() {
  return (
    <main className="account-page section">
      <span className="eyebrow">YOUR FASHION CORNER</span>
      <h1>Welcome back.</h1>
      <p>Your personal space at Fashion Corner.</p>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Email address</label>
        <input type="email" placeholder="Enter your email" />
        <label>Password</label>
        <input type="password" placeholder="Enter your password" />
        <button className="gold-button" type="submit">SIGN IN</button>
      </form>
      <small>Account authentication will be connected in a later stage.</small>
    </main>
  );
}

function App() {
  return (
  <CartProvider>
    <BrowserRouter></BrowserRouter>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<CataloguePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/her-world" element={<HerWorldPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="*" element={<main className="page section"><h1>Page not found</h1><Link to="/">Return home</Link></main>} />
        <Route path="/cart" element={<CartPage />} /> 
      </Routes>
      <Footer />
    </BrowserRouter>
  </CartProvider>
  );
}

export default App;