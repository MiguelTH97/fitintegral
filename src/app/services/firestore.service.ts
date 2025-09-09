import { inject, Injectable } from '@angular/core';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { CollectionReference } from 'firebase/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FirestoreService {
  private firestore: Firestore = inject(Firestore);

  getCollectionData<T extends { id?: string }>(collectionName: string): Observable<T[]> {
  const colRef = collection(this.firestore, collectionName) as CollectionReference<T>;
  return collectionData(colRef, { idField: 'id' });
}

}