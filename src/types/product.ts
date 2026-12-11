export type Category='Component' | 'Accessory' | 'Storage';

export interface Product{
    id:number;
    name:string;
    category:Category;
    price:number;
    stock:number;
    isActive:boolean;
    description?:string;
    href?:string;
}