import { NestFactory } from '@nestjs/core';
import { NestarBatchModule } from './nestar-batch.module.js';

async function bootstrap() {
  const app = await NestFactory.create(NestarBatchModule);
  await app.listen( 3001);
}
await bootstrap();
