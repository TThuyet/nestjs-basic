import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './modules/products/product.module';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { User } from './modules/user/user.entity';
import { Product } from './modules/products/product.entity';

@Module({
  imports: [
    ProductModule,
    UserModule,
    AuthModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '123456',
      database: 'nestjs-basic',
      entities: [User, Product], // danh sách các entity sẽ ánh xạ
      synchronize: true, //Tự động tạo bảng từ entity ( chỉ dùng trong development)
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
