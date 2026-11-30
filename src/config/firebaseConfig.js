import firebase from 'firebase';

// O app só usa o Realtime Database, por isso basta o endereço do banco
const firebaseConfig = {
  databaseURL: 'https://petcare-murilolaura-default-rtdb.firebaseio.com',
  projectId: 'petcare-murilolaura',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;
