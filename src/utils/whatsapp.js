import business from '../data/business.json';

/**
 * Builds a properly URL-encoded WhatsApp link using the single business number
 * defined in src/data/business.json.
 * Never hardcode phone numbers or wa.me links inside components.
 */
export function buildWhatsAppUrl(message) {
  const number = business.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl() {
  return buildWhatsAppUrl(business.whatsappMessages.general);
}

export function getMenuItemWhatsAppUrl(dishName) {
  const message = business.whatsappMessages.menuItem.replace('{dishName}', dishName);
  return buildWhatsAppUrl(message);
}

export function getOfferWhatsAppUrl(offerName, price) {
  const message = business.whatsappMessages.offer
    .replace('{offerName}', offerName)
    .replace('{price}', String(price));
  return buildWhatsAppUrl(message);
}

export function getPartySpaceWhatsAppUrl() {
  return buildWhatsAppUrl(business.whatsappMessages.partySpace);
}

export function getVisitWhatsAppUrl() {
  return buildWhatsAppUrl(business.whatsappMessages.visit);
}

export function getDeliveryWhatsAppUrl() {
  return buildWhatsAppUrl(business.whatsappMessages.delivery);
}
