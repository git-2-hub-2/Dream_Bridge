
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
      // Check if the date string already contains a time component.
      // A simple check for 'T' is sufficient for ISO strings.
      const isTimePresent = dateString.includes('T');
      
      // If no time is present, append it to ensure consistent timezone handling.
      // Otherwise, use the date string as-is.
      const dateToParse = isTimePresent ? dateString : `${dateString}T00:00:00`;
      
      try {
        const date = new Date(dateToParse);
        // Check if the date is valid after parsing
        if (!isNaN(date.getTime())) {
          setFormattedDate(format(date, formatString));
        } else {
          setFormattedDate("Invalid Date");
        }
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
