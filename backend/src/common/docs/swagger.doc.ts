import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { apiReference } from '@scalar/nestjs-api-reference';

export function swaggerDoc(app: INestApplication, environment: string): void {
  if (environment !== 'development') {
    return;
  }

  const docOptions = new DocumentBuilder()
    .setTitle('Bootcamp Nitech API')
    .setDescription('API documentation for Bootcamp Nitech application')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, docOptions);

  app.use('/docs/scalar', apiReference({ theme: 'deepSpace', spec: { content: document } }));

  SwaggerModule.setup('/docs/swagger', app, document);
}
