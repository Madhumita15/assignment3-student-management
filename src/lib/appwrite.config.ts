import { Client, Account, TablesDB, Storage } from "appwrite";

export const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_APPWRITE_PROJECT_END_POINT) // Your Appwrite Endpoint
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID)
;

export const account = new Account(client);
export const tablesDB = new TablesDB(client);
export const storage = new Storage(client);

export  {ID} from 'appwrite'
