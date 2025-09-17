import { registerAs } from '@nestjs/config';

import { THROTTLE_CONFIG } from '../common/constants';
import { ThrottleConfigInterface } from '../common/interfaces';

export const throttleConfig = registerAs(
  THROTTLE_CONFIG,
  (): ThrottleConfigInterface => ({
    throttlers: [
      {
        ttl: parseInt(process.env.THROTTLE_TTL ?? '60000'),
        limit: parseInt(process.env.THROTTLE_LIMIT ?? '10'),
        blockDuration: parseInt(process.env.THROTTLE_BLOCK_DURATION ?? '5000')
      }
    ]
  })
);
