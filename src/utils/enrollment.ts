import site from "../data/site.json";

export const enrollment = site.enrollment;

export type EnrollmentStatus = "open" | "waitlist" | "closed";

export interface EnrollmentCopy {
  open: string;
  waitlist: string;
  closed: string;
}

export function formatEnrollmentYears(text: string): string {
  return text
    .replaceAll("{currentYear}", enrollment.currentYear)
    .replaceAll("{nextYear}", enrollment.nextYear);
}

export function enrollmentCopy(copy: EnrollmentCopy): string {
  return formatEnrollmentYears(copy[enrollment.status as EnrollmentStatus]);
}

export function enrollmentCopyFor(
  status: EnrollmentStatus,
  copy: EnrollmentCopy
): string {
  return formatEnrollmentYears(copy[status]);
}
