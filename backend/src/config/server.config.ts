import { registerAs } from '@nestjs/config';

import * as process from 'node:process';

import { SERVER_CONFIG } from '../common/constants';
import { ServerConfigInterface } from '../common/interfaces';

export const serverConfig = registerAs(
  SERVER_CONFIG,
  (): ServerConfigInterface => ({
    environment: process.env.NODE_ENV ?? 'development',
    port: parseInt(process.env.PORT ?? '8000'),
    cors: {
      origin: process.env.CORS_ORIGIN ?? '*'
    }
  })
);
