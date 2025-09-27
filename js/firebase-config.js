// firebase.js

// Importar Firebase desde el CDN directamente
// Esto es si NO estás usando Node ni NPM

// Configuración de Firebase (el nuevo que te generaron)
const firebaseConfig = {
  apiKey: "AIzaSyCnWU71E51kRPIeXWNUoBmp14G8P39iXZo",
  authDomain: "articulacion-sonidos.firebaseapp.com",
  projectId: "articulacion-sonidos",
  storageBucket: "articulacion-sonidos.firebasestorage.app",
  messagingSenderId: "625542497491",
  appId: "1:625542497491:web:b40ea879f3f7fa3d0c8026"
};

// Inicializar Firebase con el SDK antiguo (el que vos estás usando)
firebase.initializeApp(firebaseConfig);
