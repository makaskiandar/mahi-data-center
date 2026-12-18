import { Client, Account, TablesDB, Storage, Query } from "appwrite";

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const tablesDB = new TablesDB(client);
export const storage = new Storage(client);
export { Query };

export const IDS = {
  database: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  students: import.meta.env.VITE_APPWRITE_STUDENTS_TABLE_ID,
  uploads: import.meta.env.VITE_APPWRITE_UPLOADS_TABLE_ID,
  bucket: import.meta.env.VITE_APPWRITE_BUCKET_ID,
};

export const viewUrl = (fileId) =>
  fileId ? String(storage.getFileView({ bucketId: IDS.bucket, fileId })) : "";

export const downloadUrl = (fileId) =>
  fileId ? String(storage.getFileDownload({ bucketId: IDS.bucket, fileId })) : "";