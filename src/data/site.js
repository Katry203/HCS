// Contact details shared by every section. Change them here only.
export const PHONE_DISPLAY = '01002296295'
export const PHONE_INTERNATIONAL = '201002296295'
export const EMAIL = 'HagerCreativeStudio@gmail.com'
// Leave empty to hide the Instagram icon until the profile link is ready.
export const INSTAGRAM_URL = ''
// Path to the studio logo (for example '/assets/hagar-logo.svg').
// While empty, the navbar and footer show the text wordmark, with no failed image request.
export const LOGO_SRC = ''

export const whatsappLink = (message) =>
  `https://wa.me/${PHONE_INTERNATIONAL}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const workImage = (name) => `/assets/work/${name}`
