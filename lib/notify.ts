/**
 * Hook for notifying the institute about a new enquiry. It only logs for now;
 * later phases can send an email or WhatsApp message from here. Personal details
 * are deliberately not logged.
 */
export async function sendOwnerNotification(enquiry: {
  id: string;
  type: string;
  courseInterest?: string;
  sourcePage?: string;
}) {
  console.info(
    `[enquiry] new ${enquiry.type} enquiry ${enquiry.id} | course: ${enquiry.courseInterest ?? "not specified"} | from: ${enquiry.sourcePage ?? "unknown"}`,
  );
}
