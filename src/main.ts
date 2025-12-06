import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
//import { UnifiedResponseInterceptor } from './Common/Intereceptors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //app.useGlobalInterceptors(new UnifiedResponseInterceptor());
  await app.listen(process.env.PORT ?? 3000,()=>{
    console.log(`application is running on port ${process.env.PORT}`);
  });
}
bootstrap();
