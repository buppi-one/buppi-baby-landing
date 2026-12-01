"use client";

import { useEffect } from "react";
import { DOWNLOAD_STORE_HASH } from "@/i18n/download";
import { STORE_LINKS } from "@/lib/links";

const IOS = /iPhone|iPad|iPod/i;
const ANDROID = /Android/i;

/**
 * Someone who scanned the QR code arrives on a phone with the store hash:
 * send them to the store of that phone. Anything else stays on the page.
 */
export function StoreRedirect() {
  useEffect(() => {
    if (window.location.hash !== DOWNLOAD_STORE_HASH) return;
    const agent = window.navigator.userAgent;
    if (IOS.test(agent)) window.location.replace(STORE_LINKS.appStore);
    else if (ANDROID.test(agent)) window.location.replace(STORE_LINKS.playStore);
  }, []);
  return null;
}
