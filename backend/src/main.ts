import { NestFactory } from '@nestjs/core';

import * as dotenv from 'dotenv';
import helmet from 'helmet';

import { swaggerDoc } from './common/docs';
import { AppModule } from './app.module';
import { serverConfig } from './config';

dotenv.config();

async function bootstrap() {
  const appServerConfig = serverConfig();
  const app = await NestFactory.create(AppModule);

  swaggerDoc(app, appServerConfig.environment);

  app.enableCors(appServerConfig.cors);
  app.use(helmet());

  await app.listen(appServerConfig.port);
}

void bootstrap().then();
