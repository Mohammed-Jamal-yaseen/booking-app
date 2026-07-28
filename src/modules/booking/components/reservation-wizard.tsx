"use client";

import { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  Calendar,
  ArrowRightLeft,
  Bus,
  Plane,
  ChevronLeft,
  ChevronRight,
  ArmchairIcon,
  CreditCard,
  CheckCircle2,
  Loader2,
  User,
  Phone,
  Mail,
  FileText,
  Clock,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { toast } from "@/components/ui/toast";
import { cn, formatPrice } from "@/lib/utils";
import type { ReservationStep, ReservationState } from "@/modules/booking/types";
import { searchSchema, passengerInfoSchema, paymentSchema, type SearchInput, type PassengerInfoInput, type PaymentInput } from "@/modules/booking/schemas/booking-schema";
import { searchJourneys } from "@/modules/booking/data/search-journeys";
import { getJourneySeats } from "@/modules/booking/data/get-seats";
import { getPaymentMethods } from "@/modules/booking/data/get-payment-methods";
import { createBooking } from "@/modules/booking/actions/create-booking";
import { StepIndicator } from "@/modules/booking/components/step-indicator";
import { SeatGrid } from "@/modules/booking/components/seat-grid";

const STEPS: { key: ReservationStep; label: string }[] = [
  { key: "search", label: "بحث" },
  { key: "select", label: "اختيار" },
  { key: "seats", label: "مقاعد" },
  { key: "info", label: "معلومات" },
  { key: "payment", label: "دفع" },
  { key: "confirm", label: "تأكيد" },
];

const STEP_LABELS = STEPS.map((s) => s.label);

type JourneyItem = Awaited<ReturnType<typeof searchJourneys>>["data"][number];
type SeatItem = Awaited<ReturnType<typeof getJourneySeats>>["data"] extends { seats: infer S } ? S : any[];

interface PaymentMethodItem {
  id: string;
  name: string;
  description: string | null;
  iconUrl: string | null;
}

export function ReservationWizard() {
  const router = useRouter();
  const [step, setStep] = useState<ReservationStep>("search");
  const [stepIndex, setStepIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [journeys, setJourneys] = useState<JourneyItem[]>([]);
  const [selectedJourney, setSelectedJourney] = useState<any>(null);
  const [seats, setSeats] = useState<any[]>([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<string>("");
  const [bookingResult, setBookingResult] = useState<{ id: string; journeyNumber?: number } | null>(null);
  const [searchFormData, setSearchFormData] = useState<SearchInput>({ from: "", to: "", date: "", type: "BUS" });

  const searchForm = useForm<SearchInput>({
    resolver: zodResolver(searchSchema),
    defaultValues: { from: "", to: "", date: "", type: "BUS" },
  });

  const passengerForm = useForm<PassengerInfoInput>({
    resolver: zodResolver(passengerInfoSchema),
    defaultValues: { contactName: "", contactPhone: "", contactEmail: "", notes: "", passengers: [] },
  });

  const searchParams = useSearchParams();
  const currentStepIdx = STEPS.findIndex((s) => s.key === step);

  useEffect(() => {
    const journeyId = searchParams.get("journeyId");
    if (journeyId) {
      (async () => {
        setLoading(true);
        try {
          const result = await getJourneySeats(journeyId);
          if (result.success && result.data) {
            const jd = result.data as any;
            setSelectedJourney(jd);
            setSeats(jd.seats || []);
            goTo("seats");
          }
        } catch {} finally {
          setLoading(false);
        }
      })();
    }
  }, [searchParams]);

  function goTo(newStep: ReservationStep) {
    setStep(newStep);
  }

  function swapLocations() {
    const from = searchForm.getValues("from");
    const to = searchForm.getValues("to");
    searchForm.setValue("from", to);
    searchForm.setValue("to", from);
  }

  async function handleSearch(values: SearchInput) {
    setLoading(true);
    setSearchFormData(values);
    try {
      const result = await searchJourneys(values.from, values.to, values.date, values.type);
      if (result.success) {
        setJourneys(result.data || []);
        if ((result.data || []).length === 0) {
          toast.error("لا توجد رحلات متاحة", { description: "حاول تغيير تاريخ أو وجهة البحث" });
          return;
        }
        goTo("select");
      } else {
        toast.error(result.error || "حدث خطأ");
      }
    } catch {
      toast.error("حدث خطأ أثناء البحث");
    } finally {
      setLoading(false);
    }
  }

  async function handleSelectJourney(journey: any) {
    setSelectedJourney(journey);
    setSelectedSeatIds([]);
    setLoading(true);
    try {
      const result = await getJourneySeats(journey.id);
      if (result.success && result.data) {
        const journeyData = result.data as any;
        setSeats(journeyData.seats || []);
        goTo("seats");
      } else {
        toast.error(result.error || "حدث خطأ");
      }
    } catch {
      toast.error("حدث خطأ في تحميل المقاعد");
    } finally {
      setLoading(false);
    }
  }

  function handleSeatToggle(seatId: string) {
    setSelectedSeatIds((prev) =>
      prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]
    );
  }

  function handleSeatsNext() {
    if (selectedSeatIds.length === 0) {
      toast.error("يرجى اختيار مقعد واحد على الأقل");
      return;
    }
    const count = selectedSeatIds.length;
    passengerForm.reset({
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      notes: "",
      passengers: Array.from({ length: count }, () => ({ name: "", phone: "" })),
    });
    goTo("info");
  }

  async function handlePassengerInfo(values: PassengerInfoInput) {
    setLoading(true);
    try {
      const result = await getPaymentMethods();
      if (result.success) {
        setPaymentMethods(result.data || []);
        goTo("payment");
      } else {
        toast.error("حدث خطأ في تحميل طرق الدفع");
      }
    } catch {
      toast.error("حدث خطأ");
    } finally {
      setLoading(false);
    }
  }

  async function handlePayment(values: PaymentInput) {
    if (!selectedJourney || selectedSeatIds.length === 0) return;
    setLoading(true);
    const passengerData = passengerForm.getValues();
    const totalPrice = (selectedJourney.basePrice || 0) * selectedSeatIds.length;

    try {
      const result = await createBooking({
        journeyId: selectedJourney.id,
        userId: null,
        seatIds: selectedSeatIds,
        paymentMethodId: values.paymentMethodId,
        contactName: passengerData.contactName,
        contactPhone: passengerData.contactPhone,
        contactEmail: passengerData.contactEmail,
        notes: passengerData.notes,
        passengers: passengerData.passengers,
        totalPrice,
        seatCount: selectedSeatIds.length,
      });
      if (result.success && result.data) {
        setBookingResult(result.data);
        goTo("confirm");
        toast.success("تم إنشاء الحجز بنجاح!");
      } else {
        toast.error(result.error || "فشل إنشاء الحجز");
      }
    } catch {
      toast.error("حدث خطأ أثناء إنشاء الحجز");
    } finally {
      setLoading(false);
    }
  }

  const totalPrice = selectedJourney ? (selectedJourney.basePrice || 0) * selectedSeatIds.length : 0;
  const showSidebar = ["seats", "info", "payment"].includes(step);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className={cn("space-y-6", showSidebar && "lg:col-span-2")}>
        <Card>
          <CardContent className="p-4 md:p-6">
            <StepIndicator currentStep={currentStepIdx + 1} steps={STEP_LABELS} />
          </CardContent>
        </Card>

        {/* STEP 1: SEARCH */}
        {step === "search" && (
          <Card>
            <CardHeader>
              <CardTitle>ابحث عن رحلتك</CardTitle>
              <CardDescription>أدخل مكان الانطلاق والوجهة والتاريخ</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...searchForm}>
                <form onSubmit={searchForm.handleSubmit(handleSearch)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <FormField
                      control={searchForm.control}
                      name="from"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input placeholder="من" className="pr-10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={searchForm.control}
                      name="to"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input placeholder="إلى" className="pr-10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex items-center justify-center">
                    <Button type="button" variant="ghost" size="icon" onClick={swapLocations} className="rounded-full">
                      <ArrowRightLeft className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <FormField
                      control={searchForm.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input type="date" className="pr-10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={searchForm.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex gap-2">
                              <Button
                                type="button"
                                variant={field.value === "BUS" ? "default" : "outline"}
                                className="flex-1"
                                onClick={() => field.onChange("BUS")}
                              >
                                <Bus className="ml-2 h-4 w-4" />
                                باص
                              </Button>
                              <Button
                                type="button"
                                variant={field.value === "AIRPLANE" ? "default" : "outline"}
                                className="flex-1"
                                onClick={() => field.onChange("AIRPLANE")}
                              >
                                <Plane className="ml-2 h-4 w-4" />
                                طائرة
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : <Search className="ml-2 h-4 w-4" />}
                    بحث عن رحلات
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* STEP 2: SELECT JOURNEY */}
        {step === "select" && (
          <div className="space-y-4">
            {journeys.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">لا توجد نتائج</h3>
                  <p className="text-muted-foreground mb-4">لم نعثر على رحلات مطابقة لبحثك</p>
                  <Button variant="outline" onClick={() => goTo("search")}>عودة للبحث</Button>
                </CardContent>
              </Card>
            ) : (
              journeys.map((journey: any) => (
                <Card key={journey.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleSelectJourney(journey)}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {journey.journeyType === "BUS" ? (
                          <Bus className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Plane className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className="text-sm font-medium">{journey.company?.name || "شركة"}</span>
                        {journey.company?.rating && (
                          <div className="flex items-center gap-1 text-amber-500">
                            <Star className="h-3 w-3 fill-current" />
                            <span className="text-xs">{journey.company.rating}</span>
                          </div>
                        )}
                      </div>
                      <span className="text-lg font-bold text-primary">{formatPrice(journey.basePrice)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <p className="font-semibold">{journey.originPlace}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(journey.departureTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      <div className="flex-1 flex flex-col items-center px-2">
                        <div className="flex items-center gap-1 w-full">
                          <span className="h-px flex-1 bg-border" />
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span className="h-px flex-1 bg-border" />
                        </div>
                        <span className="text-xs text-muted-foreground mt-1">
                          {Math.round((new Date(journey.arrivalTime).getTime() - new Date(journey.departureTime).getTime()) / 3600000)} س
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">{journey.destinationPlace}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(journey.arrivalTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{journey.availableSeats} مقعد متاح</span>
                      </div>
                      <Button size="sm">اختيار</Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
            <div className="flex">
              <Button variant="outline" onClick={() => goTo("search")}>
                <ChevronRight className="ml-2 h-4 w-4" />
                عودة للبحث
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: SEATS */}
        {step === "seats" && (
          <Card>
            <CardHeader>
              <CardTitle>اختر مقاعدك</CardTitle>
              <CardDescription>
                اختر المقاعد التي تريدها للرحلة من {selectedJourney?.originPlace} إلى {selectedJourney?.destinationPlace}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {seats.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                  جاري تحميل المقاعد...
                </div>
              ) : (
                <SeatGrid
                  journeyType={searchFormData.type}
                  seats={seats as any}
                  selectedSeatIds={selectedSeatIds}
                  onSeatToggle={handleSeatToggle}
                />
              )}
              <div className="mt-4 text-center text-sm text-muted-foreground">
                تم اختيار {selectedSeatIds.length} مقعد
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => goTo("select")}>
                <ChevronRight className="ml-2 h-4 w-4" />
                عودة
              </Button>
              <Button onClick={handleSeatsNext} disabled={selectedSeatIds.length === 0}>
                التالي
                <ChevronLeft className="mr-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        )}

        {/* STEP 4: INFO */}
        {step === "info" && (
          <Card>
            <CardHeader>
              <CardTitle>معلومات الحجز</CardTitle>
              <CardDescription>أدخل معلومات الاتصال وبيانات الركاب</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passengerForm}>
                <form onSubmit={passengerForm.handleSubmit(handlePassengerInfo)} className="space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm">معلومات الاتصال</h3>
                    <FormField
                      control={passengerForm.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <User className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input placeholder="الاسم الكامل" className="pr-10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <FormField
                        control={passengerForm.control}
                        name="contactPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input placeholder="رقم الهاتف" className="pr-10" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={passengerForm.control}
                        name="contactEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input placeholder="البريد الإلكتروني" className="pr-10" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={passengerForm.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <FileText className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                              <textarea
                                placeholder="ملاحظات (اختياري)"
                                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 pr-10 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                {...field}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm">بيانات الركاب</h3>
                    {Array.from({ length: Math.max(selectedSeatIds.length, 1) }).map((_, i) => (
                      <div key={i} className="p-3 border rounded-lg space-y-3">
                        <p className="text-xs font-medium text-muted-foreground">الراكب {i + 1}</p>
                        <FormField
                          control={passengerForm.control}
                          name={`passengers.${i}.name`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <div className="relative">
                                  <User className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                  <Input placeholder="اسم الراكب" className="pr-10" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={passengerForm.control}
                          name={`passengers.${i}.phone`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <div className="relative">
                                  <Phone className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                  <Input placeholder="رقم الهاتف (اختياري)" className="pr-10" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    ))}
                  </div>

                  <CardFooter className="flex justify-between px-0">
                    <Button type="button" variant="outline" onClick={() => goTo("seats")}>
                      <ChevronRight className="ml-2 h-4 w-4" />
                      عودة
                    </Button>
                    <Button type="submit" disabled={loading}>
                      {loading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : null}
                      التالي
                      <ChevronLeft className="mr-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* STEP 5: PAYMENT */}
        {step === "payment" && (
          <Card>
            <CardHeader>
              <CardTitle>طريقة الدفع</CardTitle>
              <CardDescription>اختر طريقة الدفع المناسبة لك</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...(paymentSchema as any)}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  if (!selectedPayment) {
                    toast.error("يرجى اختيار طريقة دفع");
                    return;
                  }
                  handlePayment({ paymentMethodId: selectedPayment });
                }} className="space-y-4">
                  {paymentMethods.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                      جاري تحميل طرق الدفع...
                    </div>
                  ) : (
                    <div className="grid gap-3">
                      {paymentMethods.map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedPayment(method.id)}
                          className={cn(
                            "flex items-center gap-4 p-4 rounded-lg border text-right transition-all",
                            selectedPayment === method.id
                              ? "border-primary bg-primary/5 ring-2 ring-primary"
                              : "border-input hover:border-muted-foreground/30"
                          )}
                        >
                          <div className={cn(
                            "w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg bg-primary"
                          )}>
                            <CreditCard className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold">{method.name}</p>
                            {method.description && (
                              <p className="text-sm text-muted-foreground">{method.description}</p>
                            )}
                          </div>
                          <div className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            selectedPayment === method.id ? "border-primary" : "border-muted-foreground/30"
                          )}>
                            {selectedPayment === method.id && (
                              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>سعر التذكرة</span>
                      <span>{formatPrice(selectedJourney?.basePrice || 0)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>عدد المقاعد</span>
                      <span>{selectedSeatIds.length}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                      <span>الإجمالي</span>
                      <span className="text-primary">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button type="button" variant="outline" onClick={() => goTo("info")}>
                      <ChevronRight className="ml-2 h-4 w-4" />
                      عودة
                    </Button>
                    <Button type="submit" disabled={loading || !selectedPayment} size="lg">
                      {loading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : null}
                      تأكيد الحجز
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* STEP 6: CONFIRM */}
        {step === "confirm" && (
          <Card>
            <CardContent className="p-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">تم تأكيد الحجز</h2>
                <p className="text-muted-foreground">
                  شكراً لك! تم تأكيد حجزك بنجاح.
                </p>
              </div>
              {bookingResult && (
                <div className="bg-muted/50 rounded-lg p-4 max-w-sm mx-auto space-y-2">
                  <p className="text-sm text-muted-foreground">رقم الحجز</p>
                  <p className="text-2xl font-bold text-primary font-mono">{bookingResult.id.slice(0, 8).toUpperCase()}</p>
                  {bookingResult.journeyNumber && (
                    <>
                      <p className="text-sm text-muted-foreground">رقم الرحلة</p>
                      <p className="font-semibold">{bookingResult.journeyNumber}</p>
                    </>
                  )}
                </div>
              )}
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>تم إرسال تفاصيل الحجز إلى بريدك الإلكتروني</p>
                <p>يمكنك عرض تذاكرك من صفحة التذاكر</p>
              </div>
              <div className="flex gap-3 justify-center">
                <Button onClick={() => router.push("/tickets")}>
                  <Users className="ml-2 h-4 w-4" />
                  عرض تذاكري
                </Button>
                <Button variant="outline" onClick={() => {
                  setStep("search");
                  setSelectedJourney(null);
                  setSelectedSeatIds([]);
                  setBookingResult(null);
                  setJourneys([]);
                  setSeats([]);
                }}>
                  حجز جديد
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* SIDEBAR SUMMARY */}
      {showSidebar && selectedJourney && (
        <div className="space-y-4">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-base">ملخص الحجز</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  {searchFormData.type === "BUS" ? (
                    <Bus className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Plane className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span className="font-medium">{selectedJourney.company?.name || "شركة"}</span>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">من</span>
                    <span className="font-medium">{selectedJourney.originPlace}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">إلى</span>
                    <span className="font-medium">{selectedJourney.destinationPlace}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">التاريخ</span>
                    <span className="font-medium">
                      {new Date(selectedJourney.travelDate).toLocaleDateString("ar-SA", {
                        day: "numeric", month: "short"
                      })}
                    </span>
                  </div>
                </div>
              </div>

              {selectedSeatIds.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">المقاعد المختارة</h4>
                  <div className="flex flex-wrap gap-2">
                    {seats.filter((s: any) => selectedSeatIds.includes(s.id)).map((seat: any) => (
                      <div key={seat.id} className="flex items-center gap-1 text-xs bg-primary/10 text-primary rounded-full px-2.5 py-1">
                        <ArmchairIcon className="h-3 w-3" />
                        <span>{seat.label || `مقعد ${seat.seatNumber}`}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">سعر المقعد</span>
                  <span>{formatPrice(selectedJourney.basePrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">العدد</span>
                  <span>{selectedSeatIds.length || 0}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t pt-2">
                  <span>المجموع</span>
                  <span className="text-primary">{formatPrice(totalPrice)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
