import { Bus, Plane, MapPin, Calendar, Search, Shield, HeadphonesIcon, Ticket, Star, Users, ArrowLeft, Clock } from "lucide-react";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TripList } from "@/modules/trips/components/trip-list";
import { getTrips } from "@/modules/trips/data/get-trips";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

const features = [
  { icon: Bus, title: "حجز باصات", description: "احجز باصاتك بسهولة إلى أي وجهة" },
  { icon: Plane, title: "حجز طيران", description: "احجز تذاكر الطيران بأفضل الأسعار" },
  { icon: Ticket, title: "تذاكر فورية", description: "احصل على تذكرتك فوراً بعد الحجز" },
  { icon: Shield, title: "دفع آمن", description: "طرق دفع آمنة ومتعددة" },
  { icon: HeadphonesIcon, title: "دعم 24/7", description: "فريق الدعم متاح على مدار الساعة" },
  { icon: Star, title: "ضمان الجودة", description: "نضمن لك أفضل خدمة وراحة" },
];

const popularDestinations = [
  { from: "صنعاء", to: "عدن", image: "/assist/images/logo-10.jpg", price: 5000 },
  { from: "صنعاء", to: "تعز", image: "/assist/images/logo-10.jpg", price: 3000 },
  { from: "عدن", to: "المكلا", image: "/assist/images/logo-10.jpg", price: 7000 },
  { from: "صنعاء", to: "الحديدة", image: "/assist/images/logo-10.jpg", price: 4000 },
  { from: "تعز", to: "عدن", image: "/assist/images/logo-10.jpg", price: 3500 },
  { from: "المكلا", to: "صنعاء", image: "/assist/images/logo-10.jpg", price: 8000 },
];

const stats = [
  { value: "٥٠٠٠+", label: "رحلة مكتملة" },
  { value: "١٠٠٠٠+", label: "راكب سعيد" },
  { value: "٥٠+", label: "شركة نقل" },
  { value: "٤.٨", label: "تقييم المستخدمين" },
];

export async function HomePage() {
  const result = await getTrips();
  const trips = result.success ? (result.data as any[]) : [];

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/70 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assist/images/logo-10.jpg')] opacity-5 bg-cover bg-center" />
        <MaxWidthWrapper className="relative py-16 md:py-24 space-y-8">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              احجز رحلتك بكل سهولة
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              منصة الحجز الأولى في اليمن - باصات وطيران بأسعار تنافسية
            </p>
          </div>

          <Card className="max-w-4xl mx-auto border-0 shadow-2xl">
            <CardContent className="p-6">
                <form action="/search" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="relative md:col-span-1">
                      <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        name="from"
                        placeholder="من"
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 pr-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        list="cities"
                        required
                      />
                    </div>
                    <div className="relative md:col-span-1">
                      <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        name="to"
                        placeholder="إلى"
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 pr-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        list="cities"
                        required
                      />
                    </div>
                    <datalist id="cities">
                      <option value="صنعاء" />
                      <option value="عدن" />
                      <option value="تعز" />
                      <option value="المكلا" />
                      <option value="الرياض" />
                      <option value="جدة" />
                      <option value="مكة" />
                      <option value="دبي" />
                      <option value="القاهرة" />
                    </datalist>
                    <div className="relative md:col-span-1">
                      <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        name="date"
                        type="date"
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 pr-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                    <Button type="submit" size="lg" className="h-12 text-base">
                      <Search className="ml-2 h-5 w-5" />
                      بحث
                    </Button>
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                      <input type="radio" name="type" value="0" defaultChecked className="sr-only peer" />
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 peer-checked:border-primary peer-checked:bg-primary flex items-center justify-center">
                        <Bus className="h-3 w-3 text-white hidden peer-checked:block" />
                      </div>
                      باص
                    </label>
                    <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                      <input type="radio" name="type" value="1" className="sr-only peer" />
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 peer-checked:border-primary peer-checked:bg-primary flex items-center justify-center">
                        <Plane className="h-3 w-3 text-white hidden peer-checked:block" />
                      </div>
                      طائرة
                    </label>
                  </div>
                </form>
            </CardContent>
          </Card>
        </MaxWidthWrapper>
      </section>

      <MaxWidthWrapper className="py-16 space-y-20">
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">خدماتنا</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              نقدم لك أفضل خدمات حجز التذاكر والنقل
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">وجهات شائعة</h2>
              <p className="text-muted-foreground mt-1">الرحلات الأكثر حجزاً بين المدن</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/trips" className="gap-1">
                عرض الكل
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {popularDestinations.map((dest, i) => (
              <Link key={i} href={`/search?from=${dest.from}&to=${dest.to}`}>
                <Card className="hover:shadow-md transition-shadow overflow-hidden cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-4 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-semibold text-lg">{dest.from}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <ArrowLeft className="h-3 w-3" />
                          <span>{dest.to}</span>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">يبدأ من</p>
                        <p className="text-lg font-bold text-primary">{formatPrice(dest.price)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <TripList title="أحدث الرحلات" trips={trips.slice(0, 6)} viewAllHref="/trips" />

        <section className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center space-y-6 bg-primary text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold">استعد لرحلتك الآن</h2>
          <p className="text-lg text-white/80 max-w-xl mx-auto">
            احجز رحلتك بكل سهولة بأفضل الأسعار وطرق دفع آمنة
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/search">احجز الآن</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:text-primary" asChild>
              <Link href="/trips">استعرض الرحلات</Link>
            </Button>
          </div>
        </section>
      </MaxWidthWrapper>
    </>
  );
}
