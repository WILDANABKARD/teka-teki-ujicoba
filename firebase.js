import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBpSivWVOTa2I1Yih5mr0uLvx6jdAuJzCM",
    authDomain: "wildan-1f2bd.firebaseapp.com",
    projectId: "wildan-1f2bd",
    storageBucket: "wildan-1f2bd.firebasestorage.app",
    messagingSenderId: "880547613395",
    appId: "1:880547613395:web:22d402f9bb7bd2586ce226",
    measurementId: "G-ZGJ2J4FZKK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.saveAnswer = async function(data){

    try{

        await addDoc(collection(db,"answers"),{
            ...data,
            createdAt: serverTimestamp()
        });

        console.log("Jawaban berhasil disimpan");

    }catch(err){
        console.error(err);
    }

}