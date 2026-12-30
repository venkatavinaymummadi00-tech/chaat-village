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
