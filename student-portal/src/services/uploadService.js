import { tablesDB, storage, IDS, ID, Query, viewUrl, downloadUrl } from "./appwrite";

const toUpload = (row) => ({
  id: row.$id,
  rollNo: row.rollNo,
  studentName: row.studentName,
  title: row.title,
  fileName: row.fileName,
  fileId: row.fileId,
  size: row.size,
  type: row.mimeType,
  createdAt: new Date(row.$createdAt).getTime(),
  url: viewUrl(row.fileId),
  downloadUrl: downloadUrl(row.fileId),
});

export async function getUploads(rollNo) {
  const res = await tablesDB.listRows({
    databaseId: IDS.database,
    tableId: IDS.uploads,
    queries: [Query.equal("rollNo", rollNo), Query.orderDesc("$createdAt"), Query.limit(100)],
  });
  return res.rows.map(toUpload);
}

export async function saveUpload({ file, title, student }) {
  const stored = await storage.createFile({
    bucketId: IDS.bucket,
    fileId: ID.unique(),
    file,
  });
  try {
    const row = await tablesDB.createRow({
      databaseId: IDS.database,
      tableId: IDS.uploads,
      rowId: ID.unique(),
      data: {
        rollNo: student.rollNo,
        studentName: student.name,
        title,
        fileName: file.name,
        fileId: stored.$id,
        mimeType: file.type || "application/octet-stream",
        size: file.size,
      },
    });
    return toUpload(row);
  } catch (err) {
    // don't leave an orphan file behind
    await storage.deleteFile({ bucketId: IDS.bucket, fileId: stored.$id }).catch(() => {});
    throw err;
  }
}

export async function updateUpload(record, { title, file }) {
  const data = { title };
  let newFileId = null;

  if (file) {
    const stored = await storage.createFile({
      bucketId: IDS.bucket,
      fileId: ID.unique(),
      file,
    });
    newFileId = stored.$id;
    Object.assign(data, {
      fileId: stored.$id,
      fileName: file.name,
      mimeType: file.type || "application/octet-stream",
      size: file.size,
    });
  }

  const row = await tablesDB.updateRow({
    databaseId: IDS.database,
    tableId: IDS.uploads,
    rowId: record.id,
    data,
  });

  if (newFileId) {
    storage.deleteFile({ bucketId: IDS.bucket, fileId: record.fileId }).catch(() => {});
  }
  return toUpload(row);
}

export async function deleteUpload(record) {
  await tablesDB.deleteRow({
    databaseId: IDS.database,
    tableId: IDS.uploads,
    rowId: record.id,
  });
  await storage.deleteFile({ bucketId: IDS.bucket, fileId: record.fileId }).catch(() => {});
}