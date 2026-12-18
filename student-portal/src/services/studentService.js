import { tablesDB, storage, IDS, ID, Query, viewUrl } from "./appwrite";

const KEY = "mahi_current_roll"; // only the roll number is kept locally

const toStudent = (row) => ({
  rowId: row.$id,
  name: row.name,
  rollNo: row.rollNo,
  email: row.email,
  department: row.department,
  section: row.section,
  semester: row.semester,
  photoId: row.photoId,
  photo: viewUrl(row.photoId),
});

export const getStoredRoll = () => localStorage.getItem(KEY);
export const clearStudent = () => localStorage.removeItem(KEY);

export async function fetchStudentByRoll(rollNo) {
  const res = await tablesDB.listRows({
    databaseId: IDS.database,
    tableId: IDS.students,
    queries: [Query.equal("rollNo", rollNo), Query.limit(1)],
  });
  return res.rows[0] ? toStudent(res.rows[0]) : null;
}

export async function saveStudent(data) {
  // editing -> we already know the row; new/returning -> look up by roll number
  const existing = data.rowId
    ? { rowId: data.rowId, photoId: data.photoId }
    : await fetchStudentByRoll(data.rollNo);

  // upload the photo only if it's a new one (a data URL from camera/gallery)
  let photoId = existing?.photoId || "";
  if (data.photo?.startsWith("data:")) {
    const blob = await (await fetch(data.photo)).blob();
    const file = new File([blob], `profile-${data.rollNo}.jpg`, { type: "image/jpeg" });
    const uploaded = await storage.createFile({
      bucketId: IDS.bucket,
      fileId: ID.unique(),
      file,
    });
    if (photoId) {
      storage.deleteFile({ bucketId: IDS.bucket, fileId: photoId }).catch(() => {});
    }
    photoId = uploaded.$id;
  }

  const payload = {
    name: data.name,
    rollNo: data.rollNo,
    email: data.email,
    department: data.department,
    section: data.section,
    semester: data.semester,
    photoId,
  };

  const row = existing
    ? await tablesDB.updateRow({
        databaseId: IDS.database,
        tableId: IDS.students,
        rowId: existing.rowId,
        data: payload,
      })
    : await tablesDB.createRow({
        databaseId: IDS.database,
        tableId: IDS.students,
        rowId: ID.unique(),
        data: payload,
      });

  localStorage.setItem(KEY, data.rollNo);
  return toStudent(row);
}