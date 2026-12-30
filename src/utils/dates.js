/**
 * Helpers for checking seasonal offer dates using Indian Standard Time (IST / Asia/Kolkata).
 * Keeps offers automatically hidden before their start date and after their end date.
 */

export function getTodayISTString(referenceDate = new Date()) {
  // Format as YYYY-MM-DD in Asia/Kolkata timezone.
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(referenceDate);
}

export function isOfferActive(offer, referenceDate = new Date()) {
  if (!offer || !offer.approved || !offer.enabled) {
    return false;
  }

  const todayIST = getTodayISTString(referenceDate);
  const startsOnOrBeforeToday = !offer.startDate || todayIST >= offer.startDate;
  const endsOnOrAfterToday = !offer.endDate || todayIST <= offer.endDate;

  return startsOnOrBeforeToday && endsOnOrAfterToday;
}

export function getActiveOffers(offers = [], referenceDate = new Date()) {
  return offers.filter((offer) => isOfferActive(offer, referenceDate));
}

export function formatIndianDate(dateString) {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
}

export function formatValidityRange(offers = []) {
  if (!offers.length) return '';
  const starts = offers.map((o) => o.startDate).filter(Boolean).sort();
  const ends = offers.map((o) => o.endDate).filter(Boolean).sort();
  if (!starts.length || !ends.length) return '';
  return `Valid ${formatIndianDate(starts[0])} to ${formatIndianDate(ends[ends.length - 1])}`;
}

/**
 * Computes whether the restaurant is currently open in Indian Standard Time (IST / Asia/Kolkata)
 * using the verified openingHours schedule from business.json.
 */
export function getOpenStatusIST(openingHours = [], referenceDate = new Date()) {
  if (!Array.isArray(openingHours) || openingHours.length === 0) {
    return null;
  }

  const weekday = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
  }).format(referenceDate);

  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(referenceDate);

  const hour = Number(timeParts.find((p) => p.type === 'hour')?.value ?? -1);
  const minute = Number(timeParts.find((p) => p.type === 'minute')?.value ?? -1);
  if (hour < 0 || minute < 0) return null;

  const nowMinutes = hour * 60 + minute;
  const todaySlot = openingHours.find(
    (slot) => Array.isArray(slot.schemaDays) && slot.schemaDays.includes(weekday)
  );
  if (!todaySlot || !todaySlot.opens || !todaySlot.closes) return null;

  const [openH, openM] = todaySlot.opens.split(':').map(Number);
  const [closeH, closeM] = todaySlot.closes.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  const isOpen = nowMinutes >= openMinutes && nowMinutes < closeMinutes;
  return {
    isOpen,
    label: isOpen ? 'Open Now' : 'Closed Now',
    todaySlot,
  };
}
