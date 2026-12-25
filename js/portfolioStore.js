import { firebaseConfig, adminConfig } from "./firebaseConfig.js";
import { defaultPortfolioData } from "./defaultData.js";

const localStorageKey = "ritamPortfolioCmsData";

let firebaseApp = null;
let firestoreDb = null;
let firebaseStorage = null;
let firebaseAuth = null;
let sdkModules = null;

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig &&
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_API_KEY" &&
    firebaseConfig.projectId &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID"
  );
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function mergeWithDefaults(defaults, incoming) {
  if (!incoming || typeof incoming !== "object") {
    return deepClone(defaults);
  }
  const result = Array.isArray(defaults) ? [...incoming] : { ...defaults };
  if (!Array.isArray(defaults)) {
    for (const key of Object.keys(incoming)) {
      const defVal = defaults[key];
      const incVal = incoming[key];
      if (
        defVal &&
        typeof defVal === "object" &&
        !Array.isArray(defVal) &&
        incVal &&
        typeof incVal === "object" &&
        !Array.isArray(incVal)
      ) {
        result[key] = mergeWithDefaults(defVal, incVal);
      } else {
        result[key] = incVal;
      }
    }
  }
  return result;
}

async function initFirebase() {
  if (!isFirebaseConfigured()) {
    return null;
  }
  if (sdkModules) {
    return sdkModules;
  }
  const [appMod, dbMod, storageMod, authMod] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js")
  ]);
  firebaseApp = appMod.getApps().length
    ? appMod.getApp()
    : appMod.initializeApp(firebaseConfig);
  firestoreDb = dbMod.getFirestore(firebaseApp);
  firebaseStorage = storageMod.getStorage(firebaseApp);
  firebaseAuth = authMod.getAuth(firebaseApp);
  sdkModules = { appMod, dbMod, storageMod, authMod };
  return sdkModules;
}

export function readLocalPortfolioData() {
  try {
    const raw = localStorage.getItem(localStorageKey);
    if (!raw) {
      return deepClone(defaultPortfolioData);
    }
    return mergeWithDefaults(defaultPortfolioData, JSON.parse(raw));
  } catch {
    return deepClone(defaultPortfolioData);
  }
}

export function writeLocalPortfolioData(data) {
  localStorage.setItem(localStorageKey, JSON.stringify(data));
}

export async function loadPortfolioData() {
  const localData = readLocalPortfolioData();
  if (!isFirebaseConfigured()) {
    return { data: localData, source: "local" };
  }
  try {
    const { dbMod } = await initFirebase();
    const docRef = dbMod.doc(firestoreDb, adminConfig.siteCollection, adminConfig.siteDocId);
    const snapshot = await dbMod.getDoc(docRef);
    if (snapshot.exists()) {
      const merged = mergeWithDefaults(defaultPortfolioData, snapshot.data());
      writeLocalPortfolioData(merged);
      return { data: merged, source: "firebase" };
    }
    return { data: localData, source: "local" };
  } catch {
    return { data: localData, source: "local" };
  }
}

export async function savePortfolioData(data) {
  const normalized = mergeWithDefaults(defaultPortfolioData, data);
  writeLocalPortfolioData(normalized);
  if (!isFirebaseConfigured()) {
    return { savedTo: "local" };
  }
  const { dbMod } = await initFirebase();
  const docRef = dbMod.doc(firestoreDb, adminConfig.siteCollection, adminConfig.siteDocId);
  await dbMod.setDoc(docRef, normalized, { merge: false });
  return { savedTo: "firebase" };
}

export async function resetPortfolioData() {
  const fresh = deepClone(defaultPortfolioData);
  writeLocalPortfolioData(fresh);
  if (isFirebaseConfigured()) {
    const { dbMod } = await initFirebase();
    const docRef = dbMod.doc(firestoreDb, adminConfig.siteCollection, adminConfig.siteDocId);
    await dbMod.setDoc(docRef, fresh, { merge: false });
  }
  return fresh;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export async function uploadAssetFile(file, folderName = "assets") {
  if (!isFirebaseConfigured()) {
    const dataUrl = await readFileAsDataUrl(file);
    return { url: dataUrl, storageType: "local" };
  }
  const { storageMod } = await initFirebase();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${folderName}/${Date.now()}_${safeName}`;
  const fileRef = storageMod.ref(firebaseStorage, filePath);
  await storageMod.uploadBytes(fileRef, file);
  const downloadUrl = await storageMod.getDownloadURL(fileRef);
  return { url: downloadUrl, storageType: "firebase" };
}

export async function watchAuthState(callback) {
  if (!isFirebaseConfigured()) {
    callback(null);
    return () => {};
  }
  const { authMod } = await initFirebase();
  return authMod.onAuthStateChanged(firebaseAuth, callback);
}

export async function signInAdmin(email, password) {
  const { authMod } = await initFirebase();
  const credential = await authMod.signInWithEmailAndPassword(firebaseAuth, email, password);
  if (
    Array.isArray(adminConfig.adminEmails) &&
    adminConfig.adminEmails.length > 0 &&
    !adminConfig.adminEmails.includes(credential.user.email)
  ) {
    await authMod.signOut(firebaseAuth);
    throw new Error("This account is not authorized as an admin.");
  }
  return credential.user;
}

export async function signOutAdmin() {
  if (!isFirebaseConfigured()) {
    return;
  }
  const { authMod } = await initFirebase();
  await authMod.signOut(firebaseAuth);
}

export function exportDataAsJson(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ritamxyz-portfolio-backup.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function importDataFromJson(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  return mergeWithDefaults(defaultPortfolioData, parsed);
}