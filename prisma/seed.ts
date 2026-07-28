import { PrismaClient, JourneyType, SeatClass, SeatStatus } from "@prisma/client";
import { hash } from "bcryptjs";

const db = new PrismaClient();

function generateSeatsForJourney(totalSeats: number, type: JourneyType, reservedCount: number) {
  const seatsPerRow = type === "BUS" ? 4 : 6;
  const cols = type === "BUS" ? ["A", "B", "C", "D"] : ["A", "B", "C", "D", "E", "F"];
  const seats: Array<{
    seatNumber: number;
    label: string;
    row: number;
    col: string;
    deck: number;
    isWindow: boolean;
    isAisle: boolean;
    isEmergencyExit: boolean;
    class: SeatClass;
    status: SeatStatus;
  }> = [];

  const totalRows = Math.ceil(totalSeats / seatsPerRow);

  for (let i = 1; i <= totalSeats; i++) {
    const row = Math.ceil(i / seatsPerRow);
    const colIndex = (i - 1) % seatsPerRow;
    const col = cols[colIndex];

    seats.push({
      seatNumber: i,
      label: `${row}${col}`,
      row,
      col,
      deck: 0,
      isWindow: colIndex === 0 || colIndex === seatsPerRow - 1,
      isAisle: type === "BUS" ? colIndex === 1 || colIndex === 2 : colIndex === 2 || colIndex === 3,
      isEmergencyExit: row === 1 || row === Math.floor(totalRows / 3) || row === Math.floor((totalRows * 2) / 3),
      class: row <= 4 && type === "AIRPLANE" ? "BUSINESS" : "ECONOMY",
      status: i <= reservedCount ? "RESERVED" : "AVAILABLE",
    });
  }

  return seats;
}

function generateOrderNumber(index: number): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `BK-${date}-${String(index).padStart(4, "0")}`;
}

function slugify(text: string): string {
  return text
    .replace(/[\u0600-\u06FF]/g, (char) => {
      const map: Record<string, string> = {
        "أ": "a", "إ": "i", "آ": "a", "ء": "a",
        "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h", "خ": "kh",
        "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s", "ش": "sh",
        "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh",
        "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
        "ه": "h", "و": "w", "ي": "y", "ة": "h", "ى": "a",
        " ": "-",
      };
      return map[char] || char;
    })
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function main() {
  console.log("Seeding database...");

  await db.$executeRawUnsafe("SET FOREIGN_KEY_CHECKS = 0;");

  await db.bookingSeat.deleteMany();
  await db.seat.deleteMany();
  await db.bookingOrder.deleteMany();
  await db.journey.deleteMany();
  await db.paymentMethod.deleteMany();
  await db.company.deleteMany();
  await db.place.deleteMany();
  await db.currency.deleteMany();
  await db.country.deleteMany();
  await db.passkey.deleteMany();
  await db.twoFactor.deleteMany();
  await db.session.deleteMany();
  await db.account.deleteMany();
  await db.verification.deleteMany();
  await db.user.deleteMany();

  await db.$executeRawUnsafe("SET FOREIGN_KEY_CHECKS = 1;");

  const adminPassword = await hash("Admin123!", 10);
  const userPassword = await hash("User123!", 10);

  const admin = await db.user.create({
    data: {
      name: "مدير النظام",
      email: "admin@example.com",
      password: adminPassword,
      role: "ADMIN",
      status: "ACTIVE",
      emailVerified: true,
      acceptedTerms: true,
    },
  });

  const user = await db.user.create({
    data: {
      name: "محمد ياسين",
      email: "user@example.com",
      password: userPassword,
      role: "USER",
      status: "ACTIVE",
      emailVerified: true,
      acceptedTerms: true,
    },
  });

  const yemen = await db.country.create({ data: { name: "اليمن", code: "YE", phoneCode: "+967", flagEmoji: "🇾🇪" } });
  const saudi = await db.country.create({ data: { name: "السعودية", code: "SA", phoneCode: "+966", flagEmoji: "🇸🇦" } });
  const emirates = await db.country.create({ data: { name: "الإمارات", code: "AE", phoneCode: "+971", flagEmoji: "🇦🇪" } });
  const egypt = await db.country.create({ data: { name: "مصر", code: "EG", phoneCode: "+20", flagEmoji: "🇪🇬" } });
  const jordan = await db.country.create({ data: { name: "الأردن", code: "JO", phoneCode: "+962", flagEmoji: "🇯🇴" } });

  const yer = await db.currency.create({ data: { code: "YER", name: "ريال يمني", symbol: "﷼", decimalDigits: 0 } });
  const sar = await db.currency.create({ data: { code: "SAR", name: "ريال سعودي", symbol: "﷼", decimalDigits: 2 } });
  const aed = await db.currency.create({ data: { code: "AED", name: "درهم إماراتي", symbol: "د.إ", decimalDigits: 2 } });

  const yemeniaBus = await db.company.create({
    data: { name: "اليمنية للنقل", slug: slugify("اليمنية للنقل"), logo: "/assist/images/logo-10.jpg", rating: 4.5, countryId: yemen.id, type: "BUS" },
  });
  const modernTransport = await db.company.create({
    data: { name: "النقل الحديث", slug: slugify("النقل الحديث"), logo: "/assist/images/logo-10.jpg", rating: 4.2, countryId: yemen.id, type: "BUS" },
  });
  const saptco = await db.company.create({
    data: { name: "سابتكو", slug: slugify("سابتكو"), logo: "/assist/images/logo-10.jpg", rating: 4.8, countryId: saudi.id, type: "BUS" },
  });
  const yemeniaAir = await db.company.create({
    data: { name: "اليمنية للطيران", slug: slugify("اليمنية للطيران"), logo: "/assist/images/logo-10.jpg", rating: 4.3, countryId: yemen.id, type: "AIRPLANE" },
  });
  const etihad = await db.company.create({
    data: { name: "الاتحاد للطيران", slug: slugify("الاتحاد للطيران"), logo: "/assist/images/logo-10.jpg", rating: 4.7, countryId: emirates.id, type: "AIRPLANE" },
  });
  const egyptAir = await db.company.create({
    data: { name: "مصر للطيران", slug: slugify("مصر للطيران"), logo: "/assist/images/logo-10.jpg", rating: 4.1, countryId: egypt.id, type: "AIRPLANE" },
  });

  const sanaa = await db.place.create({ data: { name: "صنعاء", slug: slugify("صنعاء"), countryId: yemen.id, city: "صنعاء" } });
  const aden = await db.place.create({ data: { name: "عدن", slug: slugify("عدن"), countryId: yemen.id, city: "عدن" } });
  const taiz = await db.place.create({ data: { name: "تعز", slug: slugify("تعز"), countryId: yemen.id, city: "تعز" } });
  const alMukalla = await db.place.create({ data: { name: "المكلا", slug: slugify("المكلا"), countryId: yemen.id, city: "المكلا" } });
  const riyadh = await db.place.create({ data: { name: "الرياض", slug: slugify("الرياض"), countryId: saudi.id, city: "الرياض" } });
  const jeddah = await db.place.create({ data: { name: "جدة", slug: slugify("جدة"), countryId: saudi.id, city: "جدة" } });
  const makkah = await db.place.create({ data: { name: "مكة", slug: slugify("مكة"), countryId: saudi.id, city: "مكة" } });
  const medina = await db.place.create({ data: { name: "المدينة", slug: slugify("المدينة"), countryId: saudi.id, city: "المدينة" } });
  const dubai = await db.place.create({ data: { name: "دبي", slug: slugify("دبي"), countryId: emirates.id, city: "دبي" } });
  const abuDhabi = await db.place.create({ data: { name: "أبوظبي", slug: slugify("أبوظبي"), countryId: emirates.id, city: "أبوظبي" } });
  const cairo = await db.place.create({ data: { name: "القاهرة", slug: slugify("القاهرة"), countryId: egypt.id, city: "القاهرة" } });
  const amman = await db.place.create({ data: { name: "عمان", slug: slugify("عمان"), countryId: jordan.id, city: "عمان" } });

  const payCash = await db.paymentMethod.create({ data: { name: "الدفع عند الركوب", code: "CASH", description: "ادفع للسائق مباشرة" } });
  const payCard = await db.paymentMethod.create({ data: { name: "بطاقة ائتمان", code: "CARD", description: "فيزا / ماستركارد" } });
  const payWallet = await db.paymentMethod.create({ data: { name: "محفظة إلكترونية", code: "WALLET", description: "STC Pay / باي بال" } });

  const journey1 = await db.journey.create({
    data: {
      journeyNumber: 1001,
      journeyType: "BUS",
      totalSeats: 48,
      availableSeats: 42,
      originPlace: "صنعاء",
      destinationPlace: "عدن",
      basePrice: 5000,
      userId: user.id,
      companyId: yemeniaBus.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-01T00:00:00.000Z"),
      departureTime: new Date("2026-08-01T08:00:00.000Z"),
      arrivalTime: new Date("2026-08-01T14:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
      notes: "رحلة يومية مريحة",
    },
  });

  const journey2 = await db.journey.create({
    data: {
      journeyNumber: 1002,
      journeyType: "BUS",
      totalSeats: 48,
      availableSeats: 45,
      originPlace: "صنعاء",
      destinationPlace: "تعز",
      basePrice: 3000,
      userId: user.id,
      companyId: modernTransport.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-01T00:00:00.000Z"),
      departureTime: new Date("2026-08-01T09:00:00.000Z"),
      arrivalTime: new Date("2026-08-01T12:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
      notes: "رحلة صباحية",
    },
  });

  const journey3 = await db.journey.create({
    data: {
      journeyNumber: 1003,
      journeyType: "BUS",
      totalSeats: 48,
      availableSeats: 46,
      originPlace: "عدن",
      destinationPlace: "المكلا",
      basePrice: 7000,
      userId: user.id,
      companyId: yemeniaBus.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-02T00:00:00.000Z"),
      departureTime: new Date("2026-08-02T07:00:00.000Z"),
      arrivalTime: new Date("2026-08-02T15:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
      notes: "رحلة ساحلية",
    },
  });

  const journey4 = await db.journey.create({
    data: {
      journeyNumber: 1004,
      journeyType: "BUS",
      totalSeats: 48,
      availableSeats: 48,
      originPlace: "الرياض",
      destinationPlace: "جدة",
      basePrice: 150,
      userId: user.id,
      companyId: saptco.id,
      currencyId: sar.id,
      travelDate: new Date("2026-08-01T00:00:00.000Z"),
      departureTime: new Date("2026-08-01T06:00:00.000Z"),
      arrivalTime: new Date("2026-08-01T10:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
    },
  });

  const journey5 = await db.journey.create({
    data: {
      journeyNumber: 1005,
      journeyType: "BUS",
      totalSeats: 48,
      availableSeats: 48,
      originPlace: "جدة",
      destinationPlace: "مكة",
      basePrice: 50,
      userId: user.id,
      companyId: saptco.id,
      currencyId: sar.id,
      travelDate: new Date("2026-08-01T00:00:00.000Z"),
      departureTime: new Date("2026-08-01T11:00:00.000Z"),
      arrivalTime: new Date("2026-08-01T12:30:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
    },
  });

  const journey6 = await db.journey.create({
    data: {
      journeyNumber: 2001,
      journeyType: "AIRPLANE",
      totalSeats: 150,
      availableSeats: 120,
      originPlace: "صنعاء",
      destinationPlace: "القاهرة",
      basePrice: 250,
      userId: user.id,
      companyId: yemeniaAir.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-02T00:00:00.000Z"),
      departureTime: new Date("2026-08-02T02:00:00.000Z"),
      arrivalTime: new Date("2026-08-02T04:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
      notes: "رحلة جوية مباشرة",
    },
  });

  const journey7 = await db.journey.create({
    data: {
      journeyNumber: 2002,
      journeyType: "AIRPLANE",
      totalSeats: 120,
      availableSeats: 98,
      originPlace: "صنعاء",
      destinationPlace: "دبي",
      basePrice: 320,
      userId: user.id,
      companyId: yemeniaAir.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-03T00:00:00.000Z"),
      departureTime: new Date("2026-08-03T03:00:00.000Z"),
      arrivalTime: new Date("2026-08-03T05:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
    },
  });

  const journey8 = await db.journey.create({
    data: {
      journeyNumber: 2003,
      journeyType: "AIRPLANE",
      totalSeats: 180,
      availableSeats: 165,
      originPlace: "دبي",
      destinationPlace: "أبوظبي",
      basePrice: 450,
      userId: user.id,
      companyId: etihad.id,
      currencyId: aed.id,
      travelDate: new Date("2026-08-04T00:00:00.000Z"),
      departureTime: new Date("2026-08-04T08:00:00.000Z"),
      arrivalTime: new Date("2026-08-04T08:45:00.000Z"),
      isPublished: true,
      isRoundTrip: true,
    },
  });

  const journey9 = await db.journey.create({
    data: {
      journeyNumber: 2004,
      journeyType: "AIRPLANE",
      totalSeats: 160,
      availableSeats: 140,
      originPlace: "القاهرة",
      destinationPlace: "جدة",
      basePrice: 200,
      userId: user.id,
      companyId: egyptAir.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-02T00:00:00.000Z"),
      departureTime: new Date("2026-08-02T10:00:00.000Z"),
      arrivalTime: new Date("2026-08-02T12:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
    },
  });

  const journey10 = await db.journey.create({
    data: {
      journeyNumber: 2005,
      journeyType: "AIRPLANE",
      totalSeats: 130,
      availableSeats: 110,
      originPlace: "دبي",
      destinationPlace: "عمان",
      basePrice: 280,
      userId: user.id,
      companyId: etihad.id,
      currencyId: yer.id,
      travelDate: new Date("2026-08-05T00:00:00.000Z"),
      departureTime: new Date("2026-08-05T06:00:00.000Z"),
      arrivalTime: new Date("2026-08-05T08:00:00.000Z"),
      isPublished: true,
      isRoundTrip: false,
    },
  });

  const allJourneys = [
    { id: journey1.id, type: "BUS" as JourneyType, totalSeats: 48, reserved: 6 },
    { id: journey2.id, type: "BUS" as JourneyType, totalSeats: 48, reserved: 3 },
    { id: journey3.id, type: "BUS" as JourneyType, totalSeats: 48, reserved: 1 },
    { id: journey4.id, type: "BUS" as JourneyType, totalSeats: 48, reserved: 0 },
    { id: journey5.id, type: "BUS" as JourneyType, totalSeats: 48, reserved: 0 },
    { id: journey6.id, type: "AIRPLANE" as JourneyType, totalSeats: 150, reserved: 30 },
    { id: journey7.id, type: "AIRPLANE" as JourneyType, totalSeats: 120, reserved: 22 },
    { id: journey8.id, type: "AIRPLANE" as JourneyType, totalSeats: 180, reserved: 15 },
    { id: journey9.id, type: "AIRPLANE" as JourneyType, totalSeats: 160, reserved: 20 },
    { id: journey10.id, type: "AIRPLANE" as JourneyType, totalSeats: 130, reserved: 20 },
  ];

  for (const j of allJourneys) {
    const seats = generateSeatsForJourney(j.totalSeats, j.type, j.reserved);
    await db.seat.createMany({
      data: seats.map((s) => ({ ...s, journeyId: j.id })),
    });
  }

  await db.bookingOrder.create({
    data: {
      orderNumber: generateOrderNumber(1),
      journeyId: journey1.id,
      userId: user.id,
      paymentMethodId: payCash.id,
      status: "CONFIRMED",
      paymentStatus: "PAID",
      totalPrice: 30000,
      seatCount: 6,
      contactName: "محمد ياسين",
      contactPhone: "777000000",
      notes: "حجز 6 مقاعد",
    },
  });

  await db.bookingOrder.create({
    data: {
      orderNumber: generateOrderNumber(2),
      journeyId: journey6.id,
      userId: user.id,
      paymentMethodId: payCard.id,
      status: "PENDING",
      paymentStatus: "UNPAID",
      totalPrice: 1250,
      seatCount: 5,
      contactName: "محمد ياسين",
      contactPhone: "777000000",
      notes: "حجز 5 مقاعد على الرحلة الجوية",
    },
  });

  await db.bookingOrder.create({
    data: {
      orderNumber: generateOrderNumber(3),
      journeyId: journey3.id,
      userId: user.id,
      paymentMethodId: payWallet.id,
      status: "CONFIRMED",
      paymentStatus: "PAID",
      totalPrice: 7000,
      seatCount: 1,
      contactName: "محمد ياسين",
      contactPhone: "777000000",
      notes: "حجز مقعد واحد",
    },
  });

  console.log("Seeding complete!");
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error(e);
    db.$disconnect();
    process.exit(1);
  });
