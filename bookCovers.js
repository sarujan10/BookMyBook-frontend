export const BOOK_COVERS_BY_ID = {
  'bmb-nov-01': '/covers/the-midnight-library.svg',
  'bmb-nov-02': '/covers/atomic-habits.svg',
  'bmb-nov-03': '/covers/psychology-of-money.svg',
  'bmb-nov-04': '/covers/the-silent-patient.svg',
  'bmb-nov-05': '/covers/project-hail-mary.svg',
  'bmb-nov-06': '/covers/attack-on-titan-vol1.svg',
  'bmb-nov-07': '/covers/the-blue-umbrella.svg',
  'bmb-nov-08': '/covers/amar-chitra-katha-mahabharata.svg',
  'bmb-nov-09': '/covers/wings-of-fire.svg',
  'bmb-nov-10': '/covers/sapiens.svg',
  'bmb-nov-11': '/covers/panchatantra.svg',
  'bmb-nov-12': '/covers/gitanjali.svg',
  'bmb-nov-13': '/covers/ikigai.svg',
  'bmb-nov-14': '/covers/verity.svg',
  'bmb-nov-15': '/covers/nineteen-eighty-four.svg',
  'bmb-01': '/covers/database-system-concepts.svg',
  'bmb-02': '/covers/operating-systems-notes.svg',
  'bmb-03': '/covers/higher-engineering-mathematics.svg',
  'bmb-04': '/covers/dsa-cpp-lab-manual.svg',
  'bmb-05': '/covers/university-pyq-papers.svg',
  'bmb-06': '/covers/signals-and-systems.svg',
  'bmb-07': '/covers/gate-cse-solved.svg',
  'bmb-08': '/covers/digital-logic-morris-mano.svg',
  'bmb-13': '/covers/clrs-algorithms.svg',
  'bmb-17': '/covers/compiler-design-notes.svg',
};

/**
 * Returns the proper cover image URL for a given book.
 * Ensures books are uniquely mapped by ID or own image field.
 * Filters out the problematic "How Innovation Works" generic photo.
 */
export function getCoverImageForBook(book) {
  if (!book) return '/covers/neutral-placeholder.svg';

  // 1. Direct ID-based mapping takes highest priority for curated catalog items
  if (book.id && BOOK_COVERS_BY_ID[book.id]) {
    return BOOK_COVERS_BY_ID[book.id];
  }

  // 2. If book has a custom coverImage that is not the generic "How Innovation Works" photo
  if (book.coverImage && typeof book.coverImage === 'string' && book.coverImage.trim() !== '') {
    // If the image is the Unsplash photo that says "How Innovation Works", do not show it unless the book is actually that title
    if (
      book.coverImage.includes('photo-1544947950-fa07a98d237f') && 
      !book.title?.toLowerCase().includes('innovation')
    ) {
      return '/covers/neutral-placeholder.svg';
    }
    return book.coverImage;
  }

  // 3. Neutral fallback placeholder
  return '/covers/neutral-placeholder.svg';
}
