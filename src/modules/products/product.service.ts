import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>
  ) {}
  getListProducts() {
    return this.productRepository.find();
  }

  getProductById(id: number) : Promise<Product | null> {
          return this.productRepository.findOneBy({id});
      }

  createProduct(body: Partial<Product>) : Promise<Product> {
    const newProduct = this.productRepository.create(body);
    newProduct.createdAt = new Date();
    return this.productRepository.save(newProduct);
  }

  getDetailProduct(id: number) {
    return this.productRepository.findOneBy({id});
  }

  async updateProduct(id: number, body: Partial<Product>) : Promise<Product | null> {
    await this.productRepository.update(id, body);
    return this.productRepository.findOneBy({id});
  }

  async deleteProduct(id: number) : Promise<Product> {
    const product = await this.productRepository.findOneBy({id});
    if(!product) {
        throw new Error('Product not found');
    }
    await this.productRepository.delete(id);
    return product;
  }
}
