// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyCGLdg9KRxtdx5RTADCIWDEHdpMS5hwGGs",
//   authDomain: "demopro-9bf58.firebaseapp.com",
//   projectId: "demopro-9bf58",
//   storageBucket: "demopro-9bf58.firebasestorage.app",
//   messagingSenderId: "382837904287",
//   appId: "1:382837904287:web:50ad22c312c3ec321863aa"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);




import admin from "firebase-admin";
import { getStorage } from "firebase-admin/storage";

const serviceAccount = {
  type: "service_account",
  project_id: "demopro-9bf58",
  private_key_id: "f5320e2a0f320ed40150e1a4471734731696f4fb",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDVn1luPBY3nM5E\nABW1FvMtylzaNCg0V8dCzFgZFSFNbqq0+eelzx6qRQv2oYt4t4FZUNU4xOr37M2U\n59JL7JrmLtNsNUW0a3+IK5xrBtrOqQ9w99nDLdv9g5EuRgzF17fKxZroyx4Iq3tH\nWzQWaSILTYTrq/9aHah3Ei/07J7WeG08ROe44+2hOrl9LZ5SOHc8vaeFpSu+78b1\nae6S48REmzhQYv03gUiDfEhLcWrWZ9TAxshGEPozeOIC+izo8AzzFV2V+SnUROdQ\nODeFMI5KRFXhHUPQk4neyQXgLD1JdZcjZUYld294BZ6EMOZI2RMy2S/j9WQAbZH+\naUjQhwBfAgMBAAECggEAHsU1PIurJ5eOnnzko5EKti3P8h5RLDj4msaUagiBI4Yt\nUKQumdObtyr67iuWy2yjVRovnF3A+rVBZ5F82TLbnQxhp9SEldhmJlch0MjL+7ie\nYMdStqqEZZ/t6ZxtepH4B10vUxju2pDY0Q5yEkhSfw5LdybvQSvEeGJGRiFPP9UV\nf8gzS0uPGWCu9v6YzDz/X2Rv7Gk9gFaD1qILOjjxJAVXRAgf1epvaLVFN7JuC+Id\nmLZMJ1N9AjKXMc6jheIvh5a/gOldUKFlCf2CDKhBJs4aGOkyhzjCJyS8BPdNe+9F\nQ/BPz39kzwSzf4WOG9gap8qkOeequbg/p9yL5RIgAQKBgQDxURrQm+eleusgZR3M\nVRV6ViFN/jDSbrrQKmP+owCtya/aYUf0dNxJDX19IUaRuK00lUv62xL8YZenTP6g\n/JlQAY1fQjFhSqch1xRc5a0BchppaIV/cL5f/RCt526wBW8lMW9pYfFL/Fo9qKL8\nH+wO8Kb+6krYtfy52Rdy0woo3wKBgQDintxWzS3l9GskKskZuNuDgdfP9dmcvd/O\nhJJ4SEoMJiIqetZfl9gNsb8RGsYHJ7RLRBs2fFuYkT1lHRea/KwRuPRGlJ/prTsf\nalGFTalb1uHfQ5Fh3jmS40TXRlFx16N71nk7W9gHUqAHXC04OT7Y3x+kRNeLQNB7\nSd7AQFyYgQKBgEV6eYL4cFCHvGy+UD8FfEKVy8790aa0tNq8ab/lxItE13nDqojq\noIXz+V5ulzfbeRr7pT2bl7LMknJby7AkKiwL1l1H3JnLeaVXnIhGpHIXHR2eN1mC\n530RipzXVlodpmuJ+S7ZQTUEeiLoi8yVkEyY4yvf3x7X/uSvaX3o3zL3AoGAREa6\nechteKewFAB0ADTqpe9btwMKIiguosjcXDLjZE+k4YmKxtg3tsCDoUKgwQ0cS8Tk\nMgE7k3bGuY0PTJmtudUwe4dRupR/iJJ+pxvj15ChEqQHzCWo0PF6DyXXaeYfEjNm\n6RRdvK8PGciSsyrEHZDztokrK4BGj66M1v1NKIECgYEA3tUVFh6yPRNLJthfg8fS\nfSskJlP/gTH+4MiuzmrkSPPQxvSronWCSXSj59EopJJcw9Zl83OtvE+CyVbCr9xo\nCoxAfXByYmbywemzuJtpUteyd3isOp8cbWeRsw9/y+Rz4qWYBcNYXOOSiXzGNq5d\nY6Asjs9ldgPOfBU+ehEx8HU=\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk-cgkfe@demopro-9bf58.iam.gserviceaccount.com",
  client_id: "118373717783320352702",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-cgkfe%40demopro-9bf58.iam.gserviceaccount.com",
  universe_domain: "googleapis.com"
};

const connectFirebase = () => {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      storageBucket: "demopro-9bf58.firebasestorage.app"
    });
    console.log("✅ Firebase Admin initialized");

  } catch (error) {
    
    console.error("❌ Firebase initialization error:", error);
  }
};

const bucket = () => getStorage().bucket();

export { connectFirebase, bucket };