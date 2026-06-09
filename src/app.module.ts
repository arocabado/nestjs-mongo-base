import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { env } from './config/env';
import { UsersModule } from './users/users.module';

@Module({
  imports: [MongooseModule.forRoot(env.MONGODB_URI), UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
