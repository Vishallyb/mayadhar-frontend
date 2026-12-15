// Single source for the homepage search box, navbar and search page filters.
// The backend serves the same lists at GET /api/search-options (backend/config/searchOptions.js).

export const SEARCH_CITIES = ['Chandigarh', 'Mohali', 'New Chandigarh', 'Panchkula', 'Zirakpur', 'Ambala', 'Gurgaon']

// Price range 50 Lakhs – 20 Cr. `value` is understood by parseBudget() (numbers are in crore).
export const SEARCH_BUDGETS = [
  { value: '0.5-1', slug: '0.5-1-cr', label: '₹50 L – ₹1 Cr' },
  { value: '1-2', slug: '1-2-cr', label: '₹1 Cr – ₹2 Cr' },
  { value: '2-5', slug: '2-5-cr', label: '₹2 Cr – ₹5 Cr' },
  { value: '5-10', slug: '5-10-cr', label: '₹5 Cr – ₹10 Cr' },
  { value: '10-20', slug: '10-20-cr', label: '₹10 Cr – ₹20 Cr' },
]

export const SEARCH_TYPES = [
  { value: 'Residential', label: 'Residential' },
  { value: 'Commercial', label: 'Commercial' },
  { value: 'Plots', label: 'Plots' },
  { value: 'Lands', label: 'Lands' },
]
