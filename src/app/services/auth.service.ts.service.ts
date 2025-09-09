import { Injectable, inject } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  User,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail,
} from '@angular/fire/auth';
import { collection, query, where, getDocs } from '@angular/fire/firestore';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);

  // Registrar nuevo usuario con email, password, nombre y apellido
  async register(email: string, password: string, nombre: string, apellido: string): Promise<User> {
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    const user = userCredential.user;

    await updateProfile(user, { displayName: `${nombre} ${apellido}` });

    await setDoc(doc(this.firestore, 'usuarios', user.uid), {
      nombre,
      apellido,
      email
    });

    // ✅ Enviar correo de verificación
    await sendEmailVerification(user);

    return user;
  }

  // Login usuario con email y password
  login(email: string, password: string): Promise<User> {
    return signInWithEmailAndPassword(this.auth, email, password)
      .then(userCredential => userCredential.user);
  }

  // Login con Google
  async loginWithGoogle(): Promise<User> {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(this.auth, provider);
    const user = result.user;

    // Guardar usuario en Firestore si es nuevo o actualizar datos básicos
    await setDoc(doc(this.firestore, 'usuarios', user.uid), {
      nombre: user.displayName || '',
      email: user.email || '',
    }, { merge: true });

    return user;
  }

  //recuperacion
  async resetPassword(email: string): Promise<void> {
  return sendPasswordResetEmail(this.auth, email);
}

 // Verificar si el correo existe en Firestore (colección 'usuarios')
  async existeCorreo(email: string): Promise<boolean> {
    const usuariosRef = collection(this.firestore, 'usuarios');
    const q = query(usuariosRef, where('email', '==', email));
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
  }

  // Logout
  logout(): Promise<void> {
    return signOut(this.auth);
  }

  // Observable del estado del usuario autenticado
  getUser(): Observable<User | null> {
    return new Observable(subscriber => {
      return this.auth.onAuthStateChanged(user => subscriber.next(user));
    });
  }
}
