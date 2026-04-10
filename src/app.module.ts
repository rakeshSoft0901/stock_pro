import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { EquityModule } from './equity/equity.module';
import { NseDataModule } from './nse-data/nse-data.module';
import { BookmarkModule } from './bookmark/bookmark.module';
import config from './config/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // makes it available everywhere
      load: [config]
    }),
    DatabaseModule,
    EquityModule,
    NseDataModule,
    BookmarkModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
