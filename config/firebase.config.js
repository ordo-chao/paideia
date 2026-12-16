import {
  initializeApp,
  cert,
  getApps,
} from 'firebase-admin/app';

import { getAuth } from 'firebase-admin/auth';

const encodedServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;

if (!encodedServiceAccount) {
  throw new Error('FIREBASE_SERVICE_ACCOUNT is missing.');
}

// Decode Base64 service account
let serviceAccount;


try {
  serviceAccount = JSON.parse(
    Buffer.from(encodedServiceAccount, 'base64').toString('utf-8')
  );
  
} catch (error) {
  throw new Error(
    `Failed to decode Firebase service account: ${error.message}`
  );
}

// Initialize Firebase only once
const firebaseApp = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: cert(serviceAccount),
    });

const adminAuth = getAuth(firebaseApp);

export default adminAuth;