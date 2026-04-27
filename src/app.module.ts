import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { ProductController } from './products/products.controller';
import { ProductService } from './products/products.service';

@Module({
  imports: [],
  controllers: [AppController, UsersController, ProductController],
  providers: [AppService, UsersService, ProductService],
})
export class AppModule {}
