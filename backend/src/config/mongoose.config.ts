import { Injectable } from '@nestjs/common';
import { MongooseModuleOptions, MongooseOptionsFactory } from '@nestjs/mongoose';

import { ServerApiVersion } from 'mongodb';

@Injectable()
export class MongooseConfig implements MongooseOptionsFactory {
  createMongooseOptions(): Promise<MongooseModuleOptions> | MongooseModuleOptions {
    return {
      uri: process.env.MONGODB_URI,
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
      },
      retryWrites: true,
      serverSelectionTimeoutMS: 5000
    };
  }
}
