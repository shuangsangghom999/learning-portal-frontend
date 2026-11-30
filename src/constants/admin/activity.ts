import {
  BookOpen,
  ClipboardList,
  FileText,
  MessageSquare,
  Newspaper,
  Receipt,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { AdminActivityKey } from "@/src/services/adminActivity";

/**
 * Cac muc cua chuong quan tri. `href` phai trung href cua muc trong ADMIN_NAV
 * (menu.ts): so moi hien canh muc do o thanh ben, va mo trang do la danh dau
 * da xem.
 */
export const ADMIN_ACTIVITY: Record<
  AdminActivityKey,
  { label: string; href: string; icon: LucideIcon; hanhDong: string }
> = {
  documents: {
    label: "Tài liệu chia sẻ",
    href: "/admin/documents",
    icon: FileText,
    hanhDong: "đã đăng tài liệu",
  },
  posts: {
    label: "Bài viết cẩm nang",
    href: "/admin/posts",
    icon: Newspaper,
    hanhDong: "đã đăng bài viết",
  },
  courses: {
    label: "Khóa học",
    href: "/admin/courses",
    icon: BookOpen,
    hanhDong: "đã tạo khóa học",
  },
  enrollments: {
    label: "Ghi danh khóa học",
    href: "/admin/enrollments",
    icon: ClipboardList,
    hanhDong: "đã đăng ký khóa học",
  },
  orders: {
    label: "Đơn hàng",
    href: "/admin/orders",
    icon: Receipt,
    hanhDong: "đã đặt đơn hàng",
  },
  reviews: {
    label: "Đánh giá khóa học",
    href: "/admin/reviews",
    icon: MessageSquare,
    hanhDong: "đã đánh giá khóa học",
  },
  users: {
    label: "Người dùng",
    href: "/admin/users",
    icon: Users,
    hanhDong: "vừa tạo tài khoản",
  },
};

/** Thu tu nhom trong chuong - giong backend. */
export const ADMIN_ACTIVITY_ORDER: AdminActivityKey[] = [
  "documents",
  "posts",
  "courses",
  "enrollments",
  "orders",
  "reviews",
  "users",
];

/** Chu tren chuong quan tri. */
export const ADMIN_BELL = {
  title: "Thông báo quản trị",
  aria: "Thông báo quản trị",
  markAll: "Đánh dấu đã xem hết",
  empty: "Chưa có gì mới.",
  error: "Không tải được thông báo.",
  more: "mục khác",
  newCount: "mới",
} as const;
