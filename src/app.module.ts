import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FirebaseModule } from './firebase/firebase.module';
import { FirestoreService } from './firestore/firestore.service';
import { FirestoreController } from './firestore/firestore.controller';
import { FirestoreModule } from './firestore/firestore.module';


@Module({
  imports: [FirebaseModule, FirestoreModule],
  controllers: [AppController, FirestoreController],
  providers: [AppService, FirestoreService],
})
export class AppModule { }
