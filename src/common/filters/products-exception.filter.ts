import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  NotFoundException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(NotFoundException)
export class ProductsExceptionFilter implements ExceptionFilter {
  catch(exception: NotFoundException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status = exception.getStatus();

    // Extract original message if provided
    const exceptionResponse: any = exception.getResponse();
    const message =
      typeof exceptionResponse === 'string'
        ? exceptionResponse
        : exceptionResponse?.message || 'Resource not found';

    // Try to extract product id from URL (/products/:id)
    const productId = request.params?.id;

    response.status(status).json({
      success: false,
      statusCode: status,
      error: productId
        ? `Product #${productId} not found`
        : message,
      suggestion:
        'Check the product ID or view all products at GET /products',
    });
  }
}