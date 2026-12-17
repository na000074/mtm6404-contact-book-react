import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAE8l6xsIyN0Y4mw_q4Me06Gjyq6TQhJnk',
  authDomain: 'mtm6404-contact-book-f291f.firebaseapp.com',
  projectId: 'mtm6404-contact-book-f291f',
  storageBucket: 'mtm6404-contact-book-f291f.firebasestorage.app',
  messagingSenderId: '428668074639',
  appId: '1:428668074639:web:26c57b2a345ce18ca74efa',
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { db }
