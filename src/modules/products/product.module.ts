import { Product } from './product.entity';
import { Module } from "@nestjs/common";
import { ProductController } from "./product.controller";
import { ProductService } from "./product.service";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports: [TypeOrmModule.forFeature([Product])], // Đăng ký entity Product
    controllers:[ProductController],
    providers:[ProductService],
})

export class ProductModule {}