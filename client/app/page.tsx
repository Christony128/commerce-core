export default function Home() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold">CommerceCore</h1>

      <p className="mt-3 text-gray-500">Your online store.</p>

      <nav className="mt-10 flex gap-6">
        <a href="/products">Products</a>
        <a href="/cart">Cart</a>
        <a href="/orders">Orders</a>
        <a href="/login">Login</a>
      </nav>
    </main>
  );
}
