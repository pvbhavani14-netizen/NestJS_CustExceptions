import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
} from '@nestjs/common';
import { ProductService } from './products.service';
import type { Product } from './products.service';
import { OrderDto } from './OrderDto';
import { UseFilters } from '@nestjs/common';
import { ProductsExceptionFilter } from '../common/filters/products-exception.filter';


import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@UseFilters(ProductsExceptionFilter)
@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // 🟢 Get all products
  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'List of products' })
  getAllProducts(): Product[] {
    return this.productService.findAll();
  }

  // 🟢 Get product by ID
  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Product details' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  getProductById(@Param('id', ParseIntPipe) id: number): Product {
    return this.productService.findOne(id);
  }

  // 🟢 Order product
  @Post(':id/order')
  @ApiOperation({ summary: 'Order a product' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiBody({
    schema: {
      example: {
        quantity: 2,
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Order successful',
  })
  @ApiResponse({
    status: 422,
    description: 'Out of stock',
  })
  orderProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: OrderDto,
  ) {
    return this.productService.orderProduct(id, body.quantity);
  }
}