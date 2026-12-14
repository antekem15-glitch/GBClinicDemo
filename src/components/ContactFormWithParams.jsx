'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import BookingForm from '@/components/BookingForm';

export default function ContactFormWithParams() {
  const searchParams = useSearchParams();

  return (
    <BookingForm
      initialService={searchParams.get('service') || 'consultant-dermatology'}
      initialStatus={searchParams.get('status') || 'new-patient'}
      initialWindow={searchParams.get('window') || 'morning'}
    />
  );
}
