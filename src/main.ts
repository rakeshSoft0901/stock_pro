import dns from 'node:dns/promises';

// ✅ Set DNS FIRST (before anything else)
dns.setServers(['1.1.1.1', '8.8.8.8']);


import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService)
  const port = configService.get<number>('app.port');
  await app.listen(port ?? 3000);
}
bootstrap();
