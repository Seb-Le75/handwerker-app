import type { LegalConsent } from "@/types";

export function isLegalConsentComplete(consent: LegalConsent) {
  return Boolean(
    consent.privacyReceived &&
    consent.cancellationReceived &&
    consent.workStartApproved &&
    consent.customerConsent === true &&
    consent.signatureDataUrl &&
    consent.consentDeclined !== true
  );
}
