import { tablesDB, IDS, Query, viewUrl, downloadUrl } from "./appwrite";

const toStudent = (row) => ({
  id: row.$id,
  name: row.name,
  rollNo: row.rollNo,
  email: row.email,
  department: row.department,
  section: row.section,
  semester: row.semester,
  photo: viewUrl(row.photoId),
});

const toUpload = (row) => ({
  id: row.$id,
  rollNo: row.rollNo,
  title: row.title,
  fileName: row.fileName,
  size: row.size,
  type: row.mimeType,
  createdAt: new Date(row.$createdAt).getTime(),
  url: viewUrl(row.fileId),
  downloadUrl: downloadUrl(row.fileId),
});

// Returns every student with their uploads attached
export async function fetchSubmissions() {
  const [studentRes, uploadRes] = await Promise.all([
    tablesDB.listRows({
      databaseId: IDS.database,
      tableId: IDS.students,
      queries: [Query.limit(500)],
    }),
    tablesDB.listRows({
      databaseId: IDS.database,
      tableId: IDS.uploads,
      queries: [Query.orderDesc("$createdAt"), Query.limit(1000)],
    }),
  ]);

  const byRoll = {};
  uploadRes.rows.map(toUpload).forEach((u) => {
    (byRoll[u.rollNo] ||= []).push(u);
  });

  return studentRes.rows
    .map(toStudent)
    .map((s) => ({ ...s, uploads: byRoll[s.rollNo] || [] }))
    .sort((a, b) => a.name.localeCompare(b.name));
}