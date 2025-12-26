
'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

interface ClientOnlyDateProps {
  dateString: string;
  format: string;
  className?: string;
}

/**
 * A component to safely format and render dates only on the client-side
 * to prevent hydration mismatches between server and client.
 */
export function ClientOnlyDate({ dateString, format: formatString, className }: ClientOnlyDateProps) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    if (dateString) {
      // Parsing with a time ensures it's interpreted consistently across timezones
      const date = new Date(dateString + 'T00:00:00');
      try {
        setFormattedDate(format(date, formatString));
      } catch (e) {
        console.error("Error formatting date:", e);
        setFormattedDate("Invalid Date");
      }
    }
  }, [dateString, formatString]);

  // Render a placeholder or nothing until the client-side formatting is done
  if (!formattedDate) {
    return <span className={className}>...</span>;
  }
  
  return <span className={className}>{formattedDate}</span>;
}
