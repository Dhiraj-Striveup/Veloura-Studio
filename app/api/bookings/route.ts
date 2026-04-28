import { NextResponse } from "next/server";
import { services } from "@/lib/salon-data";

type BookingPayload = {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
  notes?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as BookingPayload;
  const serviceNames = new Set(services.map((service) => service.title));

  if (!payload.name || !payload.phone || !payload.service || !payload.date || !payload.time) {
    return NextResponse.json({ message: "Missing required booking fields." }, { status: 400 });
  }

  if (!serviceNames.has(payload.service)) {
    return NextResponse.json({ message: "Selected service is unavailable." }, { status: 400 });
  }

  return NextResponse.json({
    message: "Booking request received.",
    booking: {
      name: payload.name,
      phone: payload.phone,
      service: payload.service,
      date: payload.date,
      time: payload.time,
      notes: payload.notes ?? "",
      receivedAt: new Date().toISOString()
    }
  });
}
