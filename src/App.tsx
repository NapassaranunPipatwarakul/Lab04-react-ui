
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import StatCard from './components/StatCard';
import { products } from './data/product';

import '@fontsource/kanit/300.css';
import '@fontsource/kanit/400.css';
import '@fontsource/kanit/500.css';
import '@fontsource/kanit/700.css';

// Test case

// const [searchTerm, setSearchTerm] = useState<string>('');

// const filteredProducts = products.filter((product) =>
//   product.name.toLowerCase().includes(searchTerm.toLowerCase())
// );

export default function App() {
  const totalProducts = products.length;
  const lowStockCount = products.filter((p) => p.stock < 5 && p.stock != 0).length;
  const totalCategories = new Set(products.map((p) => p.category)).size;

  return(
    <div className="min-h-screen bg-slate-50 text-slate-800" style={{ fontFamily: "'Kanit', sans-serif" }}>
      <Navbar />

      <main className='mx-auto max-w-6xl px-4 py-8'>
        <section id="overview">
          <h2 className='text-lg font-bold text-slate-900'>สถิติภาพรวมร้านค้า</h2>
          <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3'>
            <StatCard title='จำยนวนสินค้าทั้งหมด' value={totalProducts} color='blue' />
            <StatCard title='จำนวนสินค้าที่ใกล้หมด' value={lowStockCount} color='amber' />
            <StatCard title='จำนวนหมวดหมู่ทั้งหมด' value={totalCategories} color='emerald' />
          </div>
        </section>
        
        <section id="catalog" className='mt-10'>
          <div className='flex items-center justify-between'>
            <h2 className='text-lg font-bold text-slate-900'>แคตตาล็อกสินค้า</h2>
            <span className='text-sm text-slate-500'>มีสินค้าทั้งหมด {totalProducts} รายการ</span>
          </div>

          <div className='mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
            {products.map((products) => (<ProductCard key={products.id} product={products}/>)) }
          </div>
        </section>
      </main>
    </div>
  );
}