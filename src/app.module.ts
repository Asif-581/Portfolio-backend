import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { PersonalInfoModule } from './modules/personal-info/personal-info.module';

@Module({
  imports: [

    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
        dbName: 'Portfolio',
        // optional production settings:
        retryAttempts: 5,
        retryDelay: 3000,
      }),
    }),
    UserModule,
    AuthModule,
    PersonalInfoModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
