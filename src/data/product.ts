import type{ Product } from '../types/product';

export const products: Product[] = [
    {id: 1, name: 'CPU', category: 'Component', price: 8000, stock: 45, isActive: true , description: 'Ryzen 7', href: "https://media.kingston.com/kingston/hero/ktc-hero-ddr5-overview-lg.jpg"},
    {id: 2, name: 'GPU', category: 'Component', price: 15000, stock: 53, isActive: true , description: '5060', href: ""},
    {id: 3, name: 'RAM', category: 'Component', price: 12000, stock: 2, isActive: true , description: 'DDR5 16gb', href: ""},
    {id: 4, name: 'Mechanical Keyboard', category: 'Accessory', price: 5000, stock: 43, isActive: true , description: 'Signo', href: ""},
    {id: 5, name: 'Wireless Mouse', category: 'Accessory', price: 2000, stock: 50, isActive: true , description: 'Razer', href: ""},
    {id: 6, name: 'SSD', category: 'Storage', price: 9000, stock: 0, isActive: true , description: 'WD black', href: ""},
    {id: 7, name: 'Monitor', category: 'Accessory', price: 1500, stock: 48, isActive: true , description: 'IDK', href: ""},
    {id: 8, name: 'HDD', category: 'Storage', price: 1000, stock: 25, isActive: true , description: 'IDK tho', href: ""},
];