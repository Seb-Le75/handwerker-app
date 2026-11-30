import { describe, expect, it } from "vitest";

import { isLegalConsentComplete } from "@/lib/legal";
import type { LegalConsent } from "@/types";

const completeConsent: LegalConsent = {
  privacyReceived: true,
  cancellationReceived: true,
  workStartApproved: true,
  customerConsent: true,
  consentDeclined: false,
  signatureDataUrl: "data:image/png;base64,signed"
};

describe("legal consent gate", () => {
  it("accepts only a complete consent with customer signature", () => {
    expect(isLegalConsentComplete(completeConsent)).toBe(true);
    expect(isLegalConsentComplete({ ...completeConsent, signatureDataUrl: "" })).toBe(false);
    expect(isLegalConsentComplete({ ...completeConsent, customerConsent: false })).toBe(false);
    expect(isLegalConsentComplete({ ...completeConsent, consentDeclined: true })).toBe(false);
  });
});
