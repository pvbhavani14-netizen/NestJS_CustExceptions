import { Injectable } from '@nestjs/common';
import { OutOfStockException } from '../common/exceptions/out-of-stock.exception';
import { NotFoundException } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Injectable()
export class ProductService {
  // 🟢 Static in-memory data
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 75000, stock: 3 },
    { id: 2, name: 'Phone', price: 25000, stock: 10 },
    { id: 3, name: 'Headphones', price: 3000, stock: 0 },
  ];

  // Get all products
  findAll(): Product[] {
    return this.products;
  }

  // Get product by ID
  findOne(id: number): Product {
    const product = this.products.find(p => p.id === id);

    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }

    return product;
  }

  // Order a product
  orderProduct(id: number, quantity: number) {
    const product = this.findOne(id);

    // 🔴 Check stock
    if (quantity > product.stock) {
      throw new OutOfStockException(
        product.name,
        quantity,
        product.stock,
      );
    }

    // 🟢 Reduce stock
    product.stock -= quantity;

    return {
      success: true,
      message: `Order placed successfully for ${quantity} ${product.name}(s)`,
      remainingStock: product.stock,
    };
  }
}