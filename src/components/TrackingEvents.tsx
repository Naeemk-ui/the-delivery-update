"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const pushDataLayer = (payload: Record<string, unknown>) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  const { event, ...eventParameters } = payload;
  if (typeof event !== "string") return;

  window.gtag = window.gtag || ((...args: unknown[]) => {
    window.dataLayer?.push(args);
  });
  window.gtag("event", event, eventParameters);
};

const getAppDownloadMeta = (href: string) => {
  if (href.includes("play.google.com/store/apps/details")) {
    const appRole = href.includes("com.thedelivery.co.za.user")
      ? "customer"
      : href.includes("com.thedelivery.store_app")
        ? "store"
        : href.includes("com.thedelivery.driver_app")
          ? "driver"
          : "unknown";

    return {
      event: "app_download_android_click",
      app_platform: "android",
      app_role: appRole,
    };
  }

  if (href.includes("apps.apple.com")) {
    const appRole = href.includes("id6743215791")
      ? "customer"
      : href.includes("id6743215852")
        ? "store"
        : href.includes("id6743215798")
          ? "driver"
          : "unknown";

    return {
      event: "app_download_ios_click",
      app_platform: "ios",
      app_role: appRole,
    };
  }

  return null;
};

export default function TrackingEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest("a") as HTMLAnchorElement | null;
      if (!link?.href) return;

      const href = link.href;
      const appDownloadMeta = getAppDownloadMeta(href);
      if (appDownloadMeta) {
        pushDataLayer({
          ...appDownloadMeta,
          link_url: href,
        });
        return;
      }

      if (href.startsWith("tel:")) {
        pushDataLayer({
          event: "contact_phone_click",
          contact_method: "phone",
          link_url: href,
        });
        return;
      }

      if (href.includes("wa.me") || href.includes("whatsapp")) {
        pushDataLayer({
          event: "contact_whatsapp_click",
          contact_method: "whatsapp",
          link_url: href,
        });
        return;
      }

      if (href.includes("/deliveryman/apply") || href.includes("/deliveryman-registration")) {
        pushDataLayer({
          event: "driver_registration_start",
          registration_type: "driver",
          link_url: href,
        });
        return;
      }

      if (href.includes("/vendor/apply") || href.includes("/store-registration")) {
        pushDataLayer({
          event: "store_registration_start",
          registration_type: "store",
          link_url: href,
        });
      }
    };

    const handleDriverSubmitted = () => {
      pushDataLayer({
        event: "driver_registration_submit",
        registration_type: "driver",
      });
    };

    const handleStoreSubmitted = () => {
      pushDataLayer({
        event: "store_registration_submit",
        registration_type: "store",
      });
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("theDelivery:driverRegistrationSubmitted", handleDriverSubmitted);
    window.addEventListener("theDelivery:storeRegistrationSubmitted", handleStoreSubmitted);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("theDelivery:driverRegistrationSubmitted", handleDriverSubmitted);
      window.removeEventListener("theDelivery:storeRegistrationSubmitted", handleStoreSubmitted);
    };
  }, []);

  return null;
}
