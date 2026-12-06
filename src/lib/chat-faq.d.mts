export type ChatLanguage = "en" | "fr" | "de" | "es";
export type InquiryService =
  | "general"
  | "customer_care"
  | "business_operations"
  | "accounting_bookkeeping"
  | "social_messaging"
  | "digital_solutions"
  | "other";
export type FaqIntent =
  | "greeting"
  | "services"
  | "customer_care"
  | "social_messaging"
  | "business_operations"
  | "accounting_bookkeeping"
  | "business_support"
  | "digital_solutions"
  | "pricing"
  | "contact"
  | "unknown";

export type FaqReply = {
  intent: FaqIntent;
  answer: string;
  service: InquiryService;
  offerInquiry: boolean;
};

export const INQUIRY_SERVICES: {
  value: InquiryService;
  labels: Record<ChatLanguage, string>;
}[];

export function getWelcomeMessage(language: ChatLanguage): string;
export function getFaqReply(
  input: string,
  language: ChatLanguage,
  previousContext?: { intent: FaqIntent; service: InquiryService },
): FaqReply;
export function isInquiryService(value: unknown): value is InquiryService;
