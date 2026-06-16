import { db } from "../index";
import {
  ref as FBRef,
  child,
  get as FBGet,
  DatabaseReference,
  DataSnapshot,
  set as FBSet,
  update as FBUpdate,
} from "firebase/database";

// OOP Concept: Encapsulation & Abstraction
// Database operations are encapsulated within a service class.
class DatabaseService {
  private dbRef: DatabaseReference;

  constructor() {
    this.dbRef = FBRef(db);
  }

  public get(path: string): Promise<DataSnapshot | any> {
    return new Promise((resolve, reject) => {
      const ref: DatabaseReference = child(this.dbRef, path);
      FBGet(ref)
        .then((snapshot) => resolve(snapshot))
        .catch((error) => reject(error));
    });
  }

  public set(path: string, data: any): Promise<void> {
    return new Promise((resolve, reject) => {
      const ref: DatabaseReference = child(this.dbRef, path);
      FBSet(ref, data).then(resolve).catch(reject);
    });
  }

  public update(path: string, data: any): Promise<void> {
    return new Promise((resolve, reject) => {
      const ref: DatabaseReference = child(this.dbRef, path);
      FBUpdate(ref, data).then(resolve).catch(reject);
    });
  }
}

// OOP Concept: Singleton Pattern
// We export a single instance of the service, and bind the methods
// so that existing code importing `get`, `set`, and `update` still works.
const dbService = new DatabaseService();

const get = dbService.get.bind(dbService);
const set = dbService.set.bind(dbService);
const update = dbService.update.bind(dbService);

export { get, set, update };
