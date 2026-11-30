"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";

import {
  ADMIN_ACTIVITY,
  ADMIN_ACTIVITY_ORDER,
  ADMIN_BELL as C,
} from "@/src/constants/admin/activity";
import { gap } from "@/src/lib/time";
import type { AdminActivity } from "@/src/services/adminActivity";

import styles from "./AdminActivityBell.module.scss";

interface Props {
  data: AdminActivity | null;
  error: boolean;
  /** Mo chuong thi tai lai, khoi cho lan hoi dinh ky. */
  onOpen: () => void;
  onMarkAll: () => void;
}

const capped = (n: number) => (n > 99 ? "99+" : String(n));

/**
 * Chuong tren thanh dau trang quan tri: ai vua dang bai, dang tai lieu, dang
 * ky khoa, dat don... chia theo muc. Bam mot dong la sang trang cua muc do -
 * mo trang la tu danh dau da xem (useAdminActivity).
 */
export default function AdminActivityBell({ data, error, onOpen, onMarkAll }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", clickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", clickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const total = data?.tong ?? 0;
  const sections = ADMIN_ACTIVITY_ORDER.filter((k) => (data?.muc[k]?.moi ?? 0) > 0);
  const close = () => setOpen(false);

  return (
    <div className={styles.box} ref={box}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={total ? `${C.aria} (${total} ${C.newCount})` : C.aria}
        aria-expanded={open}
        title={C.title}
        onClick={() => {
          if (!open) onOpen();
          setOpen(!open);
        }}
      >
        <Bell size={16} aria-hidden />
        {total > 0 && <span className={styles.count}>{capped(total)}</span>}
      </button>

      {open && (
        <div className={styles.panel} role="dialog" aria-label={C.title}>
          <div className={styles.head}>
            <span className={styles.title}>{C.title}</span>
            {total > 0 && (
              <button type="button" className={styles.markAll} onClick={onMarkAll}>
                {C.markAll}
              </button>
            )}
          </div>

          <div className={styles.body}>
            {!data && error ? (
              <p className={styles.empty}>{C.error}</p>
            ) : sections.length === 0 ? (
              <p className={styles.empty}>{C.empty}</p>
            ) : (
              sections.map((k) => {
                const s = data!.muc[k];
                const cfg = ADMIN_ACTIVITY[k];
                const Icon = cfg.icon;
                return (
                  <section key={k} className={styles.group}>
                    <Link href={cfg.href} className={styles.groupHead} onClick={close}>
                      <Icon size={14} aria-hidden />
                      <span className={styles.groupLabel}>{cfg.label}</span>
                      <span className={styles.groupCount}>
                        {capped(s.moi)} {C.newCount}
                      </span>
                    </Link>
                    <ul className={styles.list}>
                      {s.ganDay.map((it) => (
                        <li key={it._id}>
                          <Link href={cfg.href} className={styles.row} onClick={close}>
                            <span className={styles.who}>
                              <strong>{it.ai}</strong> {cfg.hanhDong}
                            </span>
                            <span className={styles.what}>
                              {it.tieuDe}
                              {it.moTa ? ` · ${it.moTa}` : ""}
                            </span>
                            <span className={styles.time}>{gap(it.luc)}</span>
                          </Link>
                        </li>
                      ))}
                      {s.moi > s.ganDay.length && (
                        <li className={styles.more}>
                          +{s.moi - s.ganDay.length} {C.more}
                        </li>
                      )}
                    </ul>
                  </section>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
