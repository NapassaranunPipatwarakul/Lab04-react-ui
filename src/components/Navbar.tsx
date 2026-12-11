import '@fontsource/kanit/300.css';
import '@fontsource/kanit/400.css';
import '@fontsource/kanit/500.css';
import '@fontsource/kanit/700.css';

export default function Navbar() {
    return(
        <header className="bg-slate-900 text-white shadow-sm">
            <div style={{ fontFamily: "'Kanit', sans-serif" }} className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-sky-500 px-2.5 py-1 text-sm font-bold text-white">
                        PC
                    </span>
                    <span className="text-lg font-bold tracking-tight">TechGear Store</span>
                </div>
                <nav className="flex gap-6 text-sm font-medium text-slate-300">
                    <a href="#catalog" className="transition-colors hover:text-white">สินค้าทั้งหมด</a>
                    <a href="#cart" className="transition-colors hover:text-white">ตะกร้าสินค้า</a>   
                    </nav>
            </div>
        </header>
    );
}