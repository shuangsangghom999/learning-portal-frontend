import { apiRequest } from "./apiHelper";

// Chep theo SECTION_KEYS trong backend/src/utils/adminActivity.js. Them muc ben
// do thi them ca o day va o constants/admin/activity.ts.
export type AdminActivityKey =
  "documents" | "posts" | "courses" | "enrollments" | "orders" | "reviews" | "users";

/** Mot dong trong chuong: ai, voi cai gi, luc nao. "Lam gi" theo muc. */
export interface AdminActivityItem {
  _id: string;
  ai: string;
  tieuDe: string;
  moTa: string;
  luc: string;
}

export interface AdminActivitySection {
  /** So ban ghi moi tu lan cuoi mo trang cua muc nay. */
  moi: number;
  /** Toi da 5 dong gan nhat. */
  ganDay: AdminActivityItem[];
}

export interface AdminActivity {
  tong: number;
  muc: Record<AdminActivityKey, AdminActivitySection>;
}

/** Muc nao co gi moi. Viec chinh quan tri vien tu lam khong tinh. */
export const getAdminActivity = (): Promise<AdminActivity> =>
  apiRequest("/admin/hoat-dong-moi", { method: "GET" });

/** Danh dau da xem mot muc, hoac "tat-ca". PUT nen tu xoa bo dem GET. */
export const markAdminActivitySeen = (
  muc: AdminActivityKey | "tat-ca",
): Promise<{ daXem: AdminActivityKey[] }> =>
  apiRequest("/admin/hoat-dong-moi/da-xem", {
    method: "PUT",
    body: JSON.stringify({ muc }),
  });
