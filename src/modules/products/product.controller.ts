import { Product } from './product.entity';
import { ProductService } from './product.service';
import { Controller, Delete, Get, Post, Put, Param, Body, Patch } from '@nestjs/common';

@Controller('products')
export class ProductController {
  constructor(private readonly productService:ProductService) {}
  @Get()
  getListProducts() {
    return this.productService.getListProducts();
  }

  @Post()
  createProduct(@Body() body: Partial<Product>) : Promise<Product> {
    return this.productService.createProduct(body);
  }

  @Get(':id')
  getDetailProduct(@Param('id') id: string | number) {
    return this.productService.getProductById(Number(id));
  }

  @Patch(':id')
  updateProduct(@Param('id') id: string | number, @Body() body: Partial<Product>) {
    return this.productService.updateProduct(Number(id), body);
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string | number) {
    return this.productService.deleteProduct(Number(id));
  }
}
