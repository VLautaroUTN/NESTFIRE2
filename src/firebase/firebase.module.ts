import { Module } from '@nestjs/common';
import * as admin from 'firebase-admin';
import * as path from 'path';

@Module({
    providers: [
        {
            provide: "FIREBASE_ADMIN",
            useFactory: async () => {
                const serviceAccount = path.resolve(process.cwd(), 'src', 'config', 'key.json');
                if (!admin.apps.length) {
                    admin.initializeApp({
                        credential: admin.credential.cert(serviceAccount),
                    });
                }
                return admin.firestore();
            },
        },
    ],
    exports: ["FIREBASE_ADMIN"],
})



export class FirebaseModule { }
