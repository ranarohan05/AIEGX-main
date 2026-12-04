import { ENQUIRY_EMAIL } from '../config/enquiry.js';

export const ENQUIRY_CONFIRMATION_TITLE = 'Thank You for Contacting AIEGX!';
export const ENQUIRY_CONFIRMATION_MESSAGE = 'We appreciate your interest in AIEGX. Your email application will open with your enquiry details. Please send the email to complete your submission.';

const encodeMailtoValue = (value) => encodeURIComponent(String(value))
  .replace(/[!'()*]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`);

const hasValue = (value) => value !== undefined && value !== null && String(value).trim() !== '';

const normalizeLineBreaks = (value) => String(value).replace(/\r\n|\r|\n/g, '\r\n');

const enquirySources = {
  homepage: { heading: 'AIEGX - HOMEPAGE CONTACT ENQUIRY', subject: 'Homepage Contact' },
  contact: { heading: 'AIEGX - CONTACT US ENQUIRY', subject: 'Contact Us' },
  product: { heading: 'AIEGX - PRODUCT ENQUIRY', subject: 'Product Enquiry' },
  solution: { heading: 'AIEGX - SOLUTION ENQUIRY', subject: 'Solution Enquiry' },
};

const fieldLabels = {
  fullName: 'Name',
  name: 'Name',
  businessEmail: 'Email',
  email: 'Email',
  phoneNumber: 'Phone',
  phone: 'Phone',
  companyName: 'Company',
  company: 'Company',
  country: 'Country',
  projectType: 'Project Requirement',
  projectDescription: 'Message',
  message: 'Message',
};

const formatLabel = (value) => value
  .replace(/([A-Z])/g, ' $1')
  .replace(/^./, (letter) => letter.toUpperCase());

function formatEnquiryBody({ source, enquiryType, productName, documentName, details }) {
  // This prefix is added by the solution-page caller, so remove only that exact static prefix.
  const displayName = source === 'solution' && hasValue(productName)
    ? String(productName).replace(/^AIEGX Solution: /, '')
    : productName;
  const fields = Object.entries(details && typeof details === 'object' ? details : {})
    .filter(([key, value]) => !['enquiryType', 'inquiryType', 'productName', 'documentName'].includes(key) && hasValue(value))
    .map(([key, value]) => ({
      label: fieldLabels[key] || formatLabel(key),
      value: String(value),
    }));

  const messageField = fields.find(({ label }) => label === 'Message');
  const contactFields = fields.filter(({ label }) => label !== 'Message');
  const fieldOrder = ['Name', 'Email', 'Phone', 'Company', 'Country', 'Project Requirement'];
  contactFields.sort((left, right) => {
    const leftOrder = fieldOrder.indexOf(left.label);
    const rightOrder = fieldOrder.indexOf(right.label);
    return (leftOrder === -1 ? fieldOrder.length : leftOrder) - (rightOrder === -1 ? fieldOrder.length : rightOrder);
  });

  const lines = [
    (enquirySources[source] || enquirySources.product).heading,
    '',
    `Enquiry Type: ${hasValue(enquiryType) ? enquiryType : 'General Enquiry'}`,
  ];

  if (hasValue(displayName)) lines.push(`Product or Solution: ${displayName}`);
  if (hasValue(documentName)) lines.push(`Requested Document: ${documentName}`);
  if (contactFields.length) {
    lines.push('', 'CONTACT DETAILS', ...contactFields.map(({ label, value }) => `${label}: ${value}`));
  }
  if (messageField) lines.push('', 'MESSAGE', normalizeLineBreaks(messageField.value));

  return lines.join('\r\n');
}

export function openEnquiryEmail({ source = 'product', enquiryType, productName, documentName, details }) {
  const sourceInfo = enquirySources[source] || enquirySources.product;
  const enquiryLabel = hasValue(enquiryType) ? String(enquiryType).trim() : 'General Enquiry';
  const subject = `AIEGX Enquiry - ${sourceInfo.subject} - ${enquiryLabel}`;
  const body = formatEnquiryBody({ source, enquiryType: enquiryLabel, productName, documentName, details });
  const visitorEmail = details?.businessEmail || details?.email || '';
  const replyTo = hasValue(visitorEmail) ? `&reply-to=${encodeMailtoValue(visitorEmail)}` : '';
  const mailtoUrl = `mailto:${encodeMailtoValue(ENQUIRY_EMAIL)}?subject=${encodeMailtoValue(subject)}&body=${encodeMailtoValue(body)}${replyTo}`;

  try {
    window.location.href = mailtoUrl;
    return { attempted: true, recipient: ENQUIRY_EMAIL, subject, body, mailtoUrl };
  } catch {
    return { attempted: false, recipient: ENQUIRY_EMAIL, subject, body, mailtoUrl };
  }
}

export function scheduleEnquiryConfirmationDismiss(onDismiss, delay = 11000) {
  const timer = window.setTimeout(onDismiss, delay);
  return () => window.clearTimeout(timer);
}

export async function copyEnquiryDetails(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to the selection-based copy path below.
  }

  let textArea;
  try {
    textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    if (textArea?.parentNode) textArea.parentNode.removeChild(textArea);
  }
}
