import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ThrottlerModule } from '@nestjs/throttler';

import { CustomThrottlerGuard } from 'src/common/guards/throttler.guard';
import { RedisModule } from 'src/infra/redis/redis.module';
import { AdminModule } from 'src/modules/admin/admin.module';
import { BookModule } from 'src/modules/book/book.module';
import { CategoryModule } from 'src/modules/category/category.module';
import { ContentManagerModule } from 'src/modules/content-manager/content-manager.module';
import { EmailModule } from 'src/modules/email/emai.module';
import { SupportManagerModule } from 'src/modules/support-manager/support-manager.module';
import { TempleModule } from 'src/modules/temple/temple.module';
import configuration from '../config';
import { AuthModule } from '../modules/auth/auth.module';
import { UserModule } from '../modules/user/user.module';
import { PrismaModule } from '../prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: configuration,
      envFilePath: '.env',
    }),

    // ThrottlerModule.forRoot({
    //   throttlers: [
    //     {
    //       ttl: 1200,
    //       limit: 3,
    //     },
    //   ],
    // }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 3,
        },
      ],
    }),

    EventEmitterModule.forRoot(),

    RedisModule,
    UserModule,
    PrismaModule,
    EmailModule,
    AuthModule,
    AdminModule,
    ContentManagerModule,
    SupportManagerModule,
    BookModule,
    TempleModule,
    CategoryModule,
  ],

  controllers: [AppController],

  providers: [
    AppService,

    {
      provide: APP_GUARD,
      useClass: CustomThrottlerGuard,
    },
    // {
    //   provide: APP_GUARD,
    //   useClass: ThrottlerGuard,
    // },
  ],
})
export class AppModule {}
