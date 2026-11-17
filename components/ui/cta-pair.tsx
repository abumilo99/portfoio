import { cn } from "@/lib/utils";
import {
  enquiries,
  mailtoUrl,
  whatsappUrl,
  type ServiceKey,
} from "@/lib/content/contact";
import { Button } from "./button";

/**
 * Every service ends with the same choice: a pre-written email, or a
 * pre-written WhatsApp message. One source of truth lives in lib/content/contact.ts.
 */
export function CTAPair({
  service,
  align = "start",
  className,
}: {
  service: ServiceKey;
  align?: "start" | "center";
  className?: string;
}) {
  const enquiry = enquiries[service];

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:flex-wrap",
        align === "center" && "sm:justify-center",
        className,
      )}
    >
      <Button href={mailtoUrl(enquiry.emailSubject, enquiry.emailBody)}>
        {enquiry.cta}
      </Button>
      <Button href={whatsappUrl(enquiry.whatsapp)} variant="outline" external>
        Discuss on WhatsApp
      </Button>
    </div>
  );
}
