import { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Check,
  Clock,
  Coffee,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wifi,
  ChevronRight,
} from "lucide-react";
import type { Vendor } from "@/lib/data";
import { ItemArt, ItemLink, Price } from "./store-kit";

export function ReservationStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [bookingMessage, setBookingMessage] = useState("");

  const today = (() => {
    const d = new Date();
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  })();

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(`${checkOut}T12:00:00`).getTime() -
              new Date(`${checkIn}T12:00:00`).getTime()) /
              86400000,
          ),
        )
      : 0;

  const formatDate = (date: string) => {
    if (!date) return "Add date";
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const serviceProducts = vendor.products.filter((p) => {
    const name = p.name.toLowerCase();
    return (
      name.includes("airport pickup") ||
      name.includes("airport transfer") ||
      name.includes("transfer") ||
      name.includes("day office")
    );
  });

  const roomProducts = vendor.products.filter(
    (p) => !serviceProducts.some((service) => service.id === p.id),
  );

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      setBookingMessage("Please select both your check-in and check-out dates.");
      return;
    }
    if (checkOut <= checkIn) {
      setBookingMessage("Your check-out date must be after check-in.");
      return;
    }
    setBookingMessage(
      `${nights} night${nights === 1 ? "" : "s"} · ${adults} guest${adults === 1 ? "" : "s"} · ${rooms} room${rooms === 1 ? "" : "s"}. Explore the accommodation options below to continue.`,
    );
    document.getElementById("hotel-rooms")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const changeGuests = (value: number) => setAdults(Math.max(1, Math.min(12, value)));
  const changeRooms = (value: number) => setRooms(Math.max(1, Math.min(8, value)));

  return (
    <div
      className="storefront-page storefront-signature-reservation overflow-hidden store-category-hospitality"
      style={{ background: t.bg, color: t.ink }}
    >
      {/* HERO */}
      <section className="relative isolate min-h-[560px] overflow-hidden sm:min-h-[620px]">
        {vendor.cover ? (
          <img
            src={vendor.cover}
            alt={vendor.name}
            className="absolute inset-0 -z-20 size-full object-cover"
            width={2000}
            height={1200}
            fetchPriority="high"
          />
        ) : (
          <div
            className="absolute inset-0 -z-20 flex items-center justify-center bg-black"
          >
            <span
              className="grid size-28 place-items-center rounded-[2rem] border border-white/20 bg-white/10 text-4xl font-bold text-white/80 backdrop-blur"
              style={{ fontFamily: t.heading }}
            >
              {vendor.monogram}
            </span>
          </div>
        )}

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        <div className="mx-auto flex min-h-[560px] max-w-[1440px] items-center px-5 pb-24 pt-24 sm:min-h-[620px] sm:px-10 lg:px-16">
          <div className="max-w-3xl text-white">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.16em] uppercase backdrop-blur-md">
                <Sparkles className="size-3.5 text-amber-300" />
                {vendor.categoryLabel || "Hospitality & accommodation"}
              </span>
              {Number(vendor.reviews) > 0 && Number(vendor.rating) > 0 ? (
                <span className="flex items-center gap-1.5 text-sm font-medium text-white/90">
                  <Star className="size-4 fill-amber-300 text-amber-300" />
                  <strong className="text-white">{Number(vendor.rating).toFixed(1)}</strong>
                  <span className="text-white/60">({vendor.reviews} reviews)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white/85 backdrop-blur-md">
                  <span className="size-1.5 rounded-full" style={{ background: t.accent }} />
                  New on Peniel
                </span>
              )}
            </div>

            {vendor.tagline && (
              <p className="mt-8 text-[10px] font-bold tracking-[0.28em] text-white/60 uppercase">
                {vendor.tagline}
              </p>
            )}

            <h1 className="mt-4 max-w-2xl text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.04em]" style={{ fontFamily: t.heading }}>
              {vendor.name}
            </h1>

            {vendor.about && (
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                {vendor.about}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#hotel-rooms"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-8 py-3 text-xs font-bold sm:text-sm transition hover:scale-105"
                style={{ background: t.accent, color: t.accentInk }}
              >
                Explore accommodation
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#hotel-experience"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-3 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
              >
                Discover the hotel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING SEARCH WIDGET */}
      <section className="relative z-20 mx-auto -mt-12 max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-2xl bg-white p-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] sm:p-6 lg:p-8"
          style={{ background: t.bg }}
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                Find your perfect stay
              </h2>
            </div>
            <div
              className="hidden items-center gap-1.5 rounded-full bg-black/5 px-3 py-1.5 sm:flex"
            >
              <ShieldCheck className="size-3.5" style={{ color: t.accent }} />
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                Secure booking
              </span>
            </div>
          </div>

          <div className="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-[1fr_1fr_0.7fr_0.7fr_auto] lg:items-end">
            <div className="min-w-0">
              <label
                htmlFor="hotel-checkin"
                className="mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase opacity-60"
              >
                Check-in
              </label>
              <input
                id="hotel-checkin"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => {
                  const value = e.target.value;
                  setCheckIn(value);
                  if (checkOut && value >= checkOut) setCheckOut("");
                  setBookingMessage("");
                }}
                className="h-12 w-full min-w-0 rounded-xl border-none bg-black/5 px-4 text-xs font-semibold outline-none ring-1 ring-transparent transition focus:ring-black/10"
                style={{ color: t.ink, colorScheme: "light" }}
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="hotel-checkout"
                className="mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase opacity-60"
              >
                Check-out
              </label>
              <input
                id="hotel-checkout"
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setBookingMessage("");
                }}
                className="h-12 w-full min-w-0 rounded-xl border-none bg-black/5 px-4 text-xs font-semibold outline-none ring-1 ring-transparent transition focus:ring-black/10"
                style={{ color: t.ink, colorScheme: "light" }}
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase opacity-60">
                Guests
              </label>
              <div className="flex h-12 items-center justify-between rounded-xl bg-black/5 px-2">
                <button
                  type="button"
                  disabled={adults <= 1}
                  onClick={() => changeGuests(adults - 1)}
                  className="grid size-8 place-items-center rounded-full bg-white shadow-sm transition hover:bg-black/5 disabled:opacity-30"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="text-sm font-bold tabular-nums">
                  {adults}
                </span>
                <button
                  type="button"
                  disabled={adults >= 12}
                  onClick={() => changeGuests(adults + 1)}
                  className="grid size-8 place-items-center rounded-full bg-white shadow-sm transition hover:bg-black/5 disabled:opacity-30"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase opacity-60">
                Rooms
              </label>
              <div className="flex h-12 items-center justify-between rounded-xl bg-black/5 px-2">
                <button
                  type="button"
                  disabled={rooms <= 1}
                  onClick={() => changeRooms(rooms - 1)}
                  className="grid size-8 place-items-center rounded-full bg-white shadow-sm transition hover:bg-black/5 disabled:opacity-30"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="text-sm font-bold tabular-nums">
                  {rooms}
                </span>
                <button
                  type="button"
                  disabled={rooms >= 8}
                  onClick={() => changeRooms(rooms + 1)}
                  className="grid size-8 place-items-center rounded-full bg-white shadow-sm transition hover:bg-black/5 disabled:opacity-30"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBooking}
              className="flex h-12 items-center justify-center gap-2 rounded-xl px-8 text-sm font-bold text-white shadow-lg transition hover:scale-[1.02] active:scale-95 min-[400px]:col-span-2 lg:col-span-1"
              style={{ background: t.accent, color: t.accentInk }}
            >
              Search
            </button>
          </div>

          {bookingMessage && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2 rounded-xl bg-black/5 p-4 text-xs font-medium leading-5"
            >
              <Check className="mt-0.5 size-4 shrink-0" style={{ color: t.accent }} />
              {bookingMessage}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4 text-[10px] font-medium opacity-60">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1.5">
              <CalendarDays className="size-3" />
              {formatDate(checkIn)} – {formatDate(checkOut)}
            </span>
            {nights > 0 && (
              <span className="rounded-full bg-black/5 px-3 py-1.5">
                {nights} night{nights === 1 ? "" : "s"}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="hotel-experience"
        className="mx-auto grid max-w-[1200px] scroll-mt-20 gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-end lg:px-8"
      >
        <div>
          <p
            className="text-[10px] font-bold tracking-[0.24em] uppercase"
            style={{ color: t.accent }}
          >
            The art of hospitality
          </p>
          <h2 className="mt-5 max-w-2xl text-3xl leading-[1.15] font-medium tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            Thoughtfully designed for rest, comfort and everything in between.
          </h2>
        </div>
        <div className="lg:pl-12">
          <p className="max-w-lg text-sm leading-8 opacity-60">
            Discover a stay that brings together welcoming service, considered spaces and the little
            details that make every visit memorable.
          </p>
          <div className="mt-6 h-px w-full" style={{ background: t.line }} />
          <div className="mt-6 flex items-center gap-4">
            <div
              className="grid size-12 place-items-center rounded-full"
              style={{ background: t.soft, color: t.accent }}
            >
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold">A considered guest experience</p>
              <p className="mt-1 text-[11px] opacity-50">Comfort, convenience and attentive service.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8 lg:px-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {[
            { icon: BedDouble, title: "Beautiful spaces", description: "Thoughtful accommodation" },
            { icon: Coffee, title: "Breakfast", description: "Start the day comfortably" },
            { icon: Wifi, title: "Stay connected", description: "Fast Wi-Fi access" },
            { icon: Clock, title: "Always available", description: "24-hour reception" },
          ].map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
              style={{ borderColor: t.line, background: t.soft }}
            >
              <div
                className="grid size-10 place-items-center rounded-full bg-white shadow-sm"
                style={{ color: t.accent }}
              >
                <Icon className="size-4" />
              </div>
              <h3 className="mt-5 text-sm font-bold">{title}</h3>
              <p className="mt-1.5 text-[11px] leading-5 opacity-60">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROOMS */}
      <section id="hotel-rooms" className="scroll-mt-20" style={{ background: t.soft }}>
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-[10px] font-bold tracking-[0.24em] uppercase"
                style={{ color: t.accent }}
              >
                Find your space
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Rooms & accommodation
              </h2>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-50">
              {roomProducts.length} options
            </span>
          </div>

          {roomProducts.length === 0 ? (
            <div
              className="mt-10 rounded-2xl border bg-white p-12 text-center"
              style={{ borderColor: t.line }}
            >
              <BedDouble className="mx-auto size-10 opacity-30" />
              <p className="mt-4 text-sm font-bold">Accommodation coming soon</p>
              <p className="mt-2 text-xs opacity-50">Contact the property for room enquiries.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {roomProducts.map((p, i) => (
                <ItemLink
                  key={p.id}
                  vendor={vendor}
                  product={p}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{ borderColor: t.line }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ItemArt
                      vendor={vendor}
                      seed={i}
                      label={p.name}
                      image={p.images?.[0]}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    {p.tag && (
                      <span
                        className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[9px] font-bold tracking-[0.1em] uppercase shadow-sm"
                        style={{ background: t.accent, color: t.accentInk }}
                      >
                        {p.tag}
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 flex items-center gap-1.5 text-[10px] font-bold text-white">
                      <Star className="size-3 fill-amber-300 text-amber-300" />
                      Guest favourite
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold tracking-tight">{p.name}</h3>
                        <p className="mt-1 text-[11px] font-medium opacity-50">{p.meta || "Accommodation"}</p>
                      </div>
                      <BedDouble className="mt-1 size-5 shrink-0" style={{ color: t.accent }} />
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-6 opacity-60">{p.desc}</p>

                    <div className="mt-5 flex items-end justify-between gap-3 border-t pt-4" style={{ borderColor: t.line }}>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-45">Per night</p>
                        <div className="mt-1">
                          <Price value={p.price} vendor={vendor} />
                        </div>
                      </div>
                      <span
                        className="inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold transition group-hover:opacity-80"
                        style={{ background: t.accent, color: t.accentInk }}
                      >
                        Book Now
                      </span>
                    </div>
                  </div>
                </ItemLink>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROPERTY INFO */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24 lg:px-8">
        <div
          className="grid overflow-hidden rounded-3xl border lg:grid-cols-2"
          style={{ borderColor: t.line, background: t.soft }}
        >
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p
              className="text-[10px] font-bold tracking-[0.24em] uppercase"
              style={{ color: t.accent }}
            >
              Plan your visit
            </p>
            <h2 className="mt-5 max-w-md text-3xl leading-tight font-bold tracking-[-0.04em] sm:text-4xl">
              We look forward to welcoming you.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 opacity-60">
              Have a question about a room, a special request or your upcoming visit? Get in touch
              with the property before making your reservation.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { icon: MapPin, title: "Find your way", description: "View the property's location and contact information." },
                { icon: Clock, title: "Flexible arrangements", description: "Confirm check-in and check-out arrangements." },
                { icon: ShieldCheck, title: "Book with confidence", description: "Confirm reservation terms directly before booking." },
              ].map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-full bg-white shadow-sm" style={{ color: t.accent }}>
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-1 max-w-sm text-[11px] leading-5 opacity-55">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[350px] overflow-hidden sm:min-h-[450px]">
            {vendor.cover ? (
              <img
                src={vendor.cover}
                alt={`${vendor.name} property`}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-black">
                <span className="grid size-24 place-items-center rounded-[2rem] border border-white/20 bg-white/10 text-3xl font-bold text-white/80">
                  {vendor.monogram}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
              <p className="text-[10px] font-bold tracking-[0.24em] text-white/60 uppercase">
                Your next destination
              </p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                {vendor.name}
              </h3>
              <p className="mt-3 max-w-sm text-xs leading-6 text-white/70">
                Experience comfort, convenience and thoughtful hospitality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section
        className="px-5 py-20 text-center sm:px-8 sm:py-24"
        style={{ background: t.soft, borderTop: `1px solid ${t.line}` }}
      >
        <p
          className="text-[10px] font-bold tracking-[0.25em] uppercase"
          style={{ color: t.accent }}
        >
          An experience worth returning to
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl">
          Make room for a better stay.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 opacity-55">
          Explore our accommodation and discover a space that feels just right.
        </p>
        <a
          href="#hotel-rooms"
          className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full px-8 py-3 text-sm font-bold shadow-lg transition hover:scale-105"
          style={{ background: t.accent, color: t.accentInk }}
        >
          Explore available rooms
          <ArrowRight className="size-4" />
        </a>
      </section>
    </div>
  );
}