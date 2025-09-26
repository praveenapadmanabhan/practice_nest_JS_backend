import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [ MongooseModule.forRoot('mongodb+srv://praveenapadmanabhan479:praveena2002@cluster0.ol1r5.mongodb.net/catsdb'), 
    CatsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
