import { INestApplication } from '@nestjs/common';
import {
  ApiCreatedResponse,
  DocumentBuilder,
  getSchemaPath,
  SwaggerModule,
} from '@nestjs/swagger';

import { applyDecorators, Type } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { ResponseDto } from 'src/common/dto/response.dto';
import { ErrorResponseDto } from 'src/common/dto/error-response.dto';

export const ApiOkResponseDto = <TModel extends Type<any>>(
  model?: TModel,
  isArray = false,
) => {
  return applyDecorators(
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(ResponseDto) },
          {
            properties: {
              data: isArray
                ? {
                    type: 'array',
                    items: { $ref: getSchemaPath(model) },
                  }
                : { $ref: getSchemaPath(model) },
            },
          },
        ],
      },
    }),
  );
};

export const ApiCreatedResponseDto = <TModel extends Type<any>>(
  model: TModel,
) => {
  return applyDecorators(
    ApiCreatedResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(ResponseDto) },
          {
            properties: {
              data: { $ref: getSchemaPath(model) },
            },
          },
        ],
      },
    }),
  );
};

export function setupSwagger(app: INestApplication) {
  const docsConfig = new DocumentBuilder()
    .setTitle('Portfolio')
    .setDescription('API to manage portfolio and images')
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' },
      'accessToken',
    )
    .build();

  const document = SwaggerModule.createDocument(app, docsConfig, {
    extraModels: [ResponseDto, ErrorResponseDto],
  });
  SwaggerModule.setup('docs', app, document);
}
