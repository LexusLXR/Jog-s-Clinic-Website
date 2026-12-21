const PHONE_PATTERN = /^[0-9]{10}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const CLINIC_TIMEZONE = process.env.CLINIC_TIMEZONE || "Asia/Kolkata";

function todayInClinicTimezone() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CLINIC_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function isRealDate(value) {
  if (!DATE_PATTERN.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function asText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function validateAppointment(body) {
  const input = body && typeof body === "object" ? body : {};

  const patientName = asText(input.patientName);
  const attendantName = asText(input.attendantName);
  const phone = asText(input.phone);
  const address = asText(input.address);
  const preferredDate = asText(input.preferredDate);
  const preferredTime = asText(input.preferredTime);

  const errors = {};

  if (!patientName) {
    errors.patientName = "Patient's full name is required.";
  } else if (patientName.length > 120) {
    errors.patientName = "Patient's full name must be 120 characters or fewer.";
  }

  if (attendantName.length > 120) {
    errors.attendantName = "Accompanying person's name must be 120 characters or fewer.";
  }

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Phone number must be exactly 10 digits.";
  }

  if (!address) {
    errors.address = "Complete address is required.";
  } else if (address.length > 1000) {
    errors.address = "Address must be 1000 characters or fewer.";
  }

  if (!preferredDate) {
    errors.preferredDate = "Preferred date is required.";
  } else if (!isRealDate(preferredDate)) {
    errors.preferredDate = "Preferred date must be a valid date in YYYY-MM-DD format.";
  } else if (preferredDate < todayInClinicTimezone()) {
    errors.preferredDate = "Preferred date cannot be in the past.";
  }

  if (!preferredTime) {
    errors.preferredTime = "Preferred time is required.";
  } else if (!TIME_PATTERN.test(preferredTime)) {
    errors.preferredTime = "Preferred time must be a valid time in HH:MM format.";
  }

  return {
    errors,
    values: {
      patientName,
      attendantName: attendantName || null,
      phone,
      address,
      preferredDate,
      preferredTime,
    },
  };
}