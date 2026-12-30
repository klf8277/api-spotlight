"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/browser";

/**
 * Sentry 浏览器端错误监控初始化（仅错误监控，无性能追踪/回放）。
 * DSN 来自构建期注入的 NEXT_PUBLIC_SENTRY_DSN（Actions Secret），
 * 缺失时静默跳过，本地与无凭据构建不受影响。
 */
export default function SentryInit() {
  useEffect(() => {
    const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (!dsn) return;
    Sentry.init({
      dsn,
      tracesSampleRate: 0,
      profileSessionSampleRate: 0,
      replaysSessionSampleRate: 0,
      replaysOnErrorSampleRate: 0,
    });
  }, []);
  return null;
}
