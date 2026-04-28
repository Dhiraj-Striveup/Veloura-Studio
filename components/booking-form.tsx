"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Service } from "@/lib/salon-data";

type BookingFormProps = {
  services: Service[];
  selectedService?: string;
};

export function BookingForm({ services, selectedService = "" }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [formValues, setFormValues] = useState({
    service: selectedService,
    name: "",
    phone: "",
    date: "",
    time: "",
    notes: ""
  });

  const selectedServiceDetails = useMemo(
    () => services.find((service) => service.title === formValues.service),
    [formValues.service, services]
  );

  function updateValue(name: keyof typeof formValues, value: string) {
    setStatus("idle");
    setMessage("");
    setFormValues((current) => ({ ...current, [name]: value }));
  }

  function goToStep(nextStep: number) {
    if (nextStep === 2 && !formValues.service) {
      setMessage("Choose a service to continue.");
      return;
    }

    if (nextStep === 3 && (!formValues.name || !formValues.phone || !formValues.date || !formValues.time)) {
      setMessage("Add your name, phone, preferred date, and time window.");
      return;
    }

    setMessage("");
    setStep(nextStep);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues)
      });

      if (!response.ok) throw new Error("Booking request failed");

      setStatus("success");
      setMessage("Thank you. A Veloura concierge will confirm your appointment shortly.");
      setStep(4);
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please call or WhatsApp us and we will help right away.");
    }
  }

  return (
    <form className="booking-form booking-wizard reveal is-visible" aria-label="Appointment request form" onSubmit={handleSubmit}>
      <div className="wizard-progress full-field" aria-label={`Booking step ${step} of 4`}>
        {["Service", "Details", "Review", "Done"].map((label, index) => (
          <span className={step >= index + 1 ? "is-active" : ""} key={label}>
            {label}
          </span>
        ))}
      </div>

      {step === 1 ? (
        <div className="service-picker full-field">
          <p className="wizard-helper">Choose the ritual you are most interested in. We can adjust the final service during confirmation.</p>
          {services.map((service) => (
            <button
              className={formValues.service === service.title ? "is-selected" : ""}
              type="button"
              key={service.slug}
              onClick={() => updateValue("service", service.title)}
            >
              <span>
                <strong>{service.title}</strong>
                <small>
                  {service.category} - {service.duration}
                </small>
              </span>
              <em>{service.priceLabel}</em>
            </button>
          ))}
        </div>
      ) : null}

      {step === 2 ? (
        <>
          <label>
            Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={formValues.name}
              onChange={(event) => updateValue("name", event.target.value)}
              required
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+1 555 000 0000"
              value={formValues.phone}
              onChange={(event) => updateValue("phone", event.target.value)}
              required
            />
          </label>
          <label className="full-field">
            Preferred Date
            <input
              type="date"
              name="date"
              value={formValues.date}
              onChange={(event) => updateValue("date", event.target.value)}
              required
            />
          </label>
          <label className="full-field">
            Preferred Time
            <select
              name="time"
              value={formValues.time}
              onChange={(event) => updateValue("time", event.target.value)}
              required
            >
              <option value="">Select a time window</option>
              <option>Morning, 10 AM-12 PM</option>
              <option>Afternoon, 12 PM-3 PM</option>
              <option>Late afternoon, 3 PM-5 PM</option>
              <option>Evening, 5 PM-7 PM</option>
            </select>
          </label>
        </>
      ) : null}

      {step === 3 ? (
        <>
          <div className="booking-summary full-field">
            <span>Selected service</span>
            <strong>{formValues.service}</strong>
            {selectedServiceDetails ? (
              <p>
                {selectedServiceDetails.duration} - {selectedServiceDetails.priceLabel} - {formValues.date} - {formValues.time}
              </p>
            ) : null}
          </div>
          <label className="full-field">
            Notes
            <textarea
              name="notes"
              rows={4}
              placeholder="Occasion, hair length, skin concerns, or timing notes"
              value={formValues.notes}
              onChange={(event) => updateValue("notes", event.target.value)}
            />
          </label>
        </>
      ) : null}

      {step === 4 ? (
        <div className="booking-success full-field">
          <span>Request received</span>
          <h3>Your Veloura concierge has the details.</h3>
          <p>We will confirm {formValues.service} for {formValues.date} during {formValues.time} by phone or WhatsApp shortly.</p>
        </div>
      ) : null}

      {step < 4 ? (
        <div className="wizard-actions full-field">
          {step > 1 ? (
            <button className="btn btn-ghost" type="button" onClick={() => goToStep(step - 1)}>
              Back
            </button>
          ) : null}
          {step < 3 ? (
            <button className="btn btn-primary" type="button" onClick={() => goToStep(step + 1)}>
              Continue
            </button>
          ) : (
            <button className="btn btn-primary booking-submit" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending Request" : "Request Appointment"}
            </button>
          )}
        </div>
      ) : null}

      {step === 3 ? (
        <div className="booking-reassurance full-field">
          <p>Free cancellation up to 24 hrs.</p>
          <a href="/#faq">Read the FAQ</a>
        </div>
      ) : null}

      <p className={`form-note ${status === "error" ? "form-note-error" : ""}`} role="status" aria-live="polite">
        {message || "Requests are confirmed by a Veloura concierge. No payment is required today."}
      </p>
    </form>
  );
}
