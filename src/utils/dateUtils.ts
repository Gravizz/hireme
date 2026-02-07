/**
 * Calculates the duration between two dates in years and months.
 * 
 * @param startDateStr - The start date in "YYYY-MM" or "YYYY-MM-DD" format.
 * @param endDateStr - The end date in "YYYY-MM" or "YYYY-MM-DD" format. 
 *                     If undefined or 'Present', uses the current date.
 * @returns A string representing the duration (e.g., "1 yr 2 mos").
 */
export function calculateDuration(startDateStr: string, endDateStr?: string | 'Present'): string {
  const startDate = new Date(startDateStr);
  const endDate = (!endDateStr || endDateStr === 'Present') ? new Date() : new Date(endDateStr);

  // Validate dates
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    return "";
  }

  let years = endDate.getFullYear() - startDate.getFullYear();
  let months = endDate.getMonth() - startDate.getMonth();

  // Adjust for negative months (e.g., end month is before start month in the next year)
  if (months < 0) {
    years--;
    months += 12;
  }
  
  // Add 1 month to include the starting month in the count (inclusive duration)
  // e.g. Jan to Jan is 1 month, not 0.
  // Except if the dates are the same, it usually counts as 1 month of experience.
  // Let's refine the logic to match typical resume standards.
  // Standard is usually: difference in months + 1 (if we count inclusive).
  
  // Let's re-calculate using total months for easier `+1` logic
  const startTotalMonths = startDate.getFullYear() * 12 + startDate.getMonth();
  const endTotalMonths = endDate.getFullYear() * 12 + endDate.getMonth();
  
  // We usually want inclusive duration, e.g. "Jan 2024 - Feb 2024" is 2 months.
  // "Jan 2024 - Jan 2024" is 1 month.
  let diffMonths = endTotalMonths - startTotalMonths + 1;

  if (diffMonths < 0) return "";
  
  years = Math.floor(diffMonths / 12);
  months = diffMonths % 12;

  const parts = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
  }

  return parts.join(' ');
}
