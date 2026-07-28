export const SITE_NAME = "يامسافر";
export const SITE_DESCRIPTION = "حجز تذاكر الباصات بسهولة";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const ITEMS_PER_PAGE = 9;

export const NAV_LINKS = [
  { id: "0", text: "الرئيسية", to: "/" },
  { id: "1", text: "الشركات", to: "/companies" },
  { id: "2", text: "الرحلات", to: "/trips" },
  { id: "3", text: "الحجوزات", to: "/tickets" },
  { id: "4", text: "حسابي", to: "/profile" },
] as const;

export const JOURNEY_TYPES = {
  0: "عادي",
  1: "VIP",
} as const;

export const BOOKING_STATUS = {
  PENDING: "قيد الانتظار",
  CONFIRMED: "مؤكد",
  CANCELLED: "ملغي",
  COMPLETED: "مكتمل",
} as const;
