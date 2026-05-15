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
import { EkadashiModule } from 'src/modules/ekadashi/ekadashi.module';
import { EmailModule } from 'src/modules/email/emai.module';
import { GiftModule } from 'src/modules/gift/gift.module';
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
    //       ttl: 60000,
    //       limit: 60,
    //     },
    //   ],
    // }),

    ThrottlerModule.forRoot({
      throttlers: [
        { name: 'short', ttl: 1000, limit: 3 }, // 3 req / second
        { name: 'medium', ttl: 10000, limit: 20 }, // 20 req / 10 seconds
        { name: 'long', ttl: 60000, limit: 60 }, // 60 req / minute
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
    GiftModule,
    EkadashiModule,
  ],

  controllers: [AppController],

  providers: [
    AppService,

    {
      provide: APP_GUARD,
      useClass: CustomThrottlerGuard,
    },
  ],
})
export class AppModule {}
