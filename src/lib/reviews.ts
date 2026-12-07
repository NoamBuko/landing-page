// Client reviews shown in the Reviews section, under "Our work".
// The section is hidden while this list is empty.
// Only add real reviews, copied word for word (from Google or a WhatsApp message the client
// agreed to share). Keep each one in the language it was written in.
export interface Review {
  name: string;
  business?: string;
  text: string;
  source: 'google' | 'whatsapp';
}

export const REVIEWS: Review[] = [
  // { name: '', business: '', text: '', source: 'google' },
];
