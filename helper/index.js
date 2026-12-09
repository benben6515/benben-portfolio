export const copyToBoard = (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
  }

  // Fallback for older browsers or non-secure contexts
  const textArea = document.createElement('textarea')
  textArea.value = text
  textArea.style.position = 'fixed'
  textArea.style.left = '-9999px'
  document.body.appendChild(textArea)
  textArea.focus()
  textArea.select()

  return new Promise((resolve, reject) => {
    const success = document.execCommand('copy')
    document.body.removeChild(textArea)
    if (success) {
      resolve()
    } else {
      reject(new Error('Copy failed'))
    }
  })
}

// Full years elapsed since the given start month (month is 1-based)
export const yearsSince = (year, month) => {
  const now = new Date()
  return now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0)
}

// Routes rendered in English; every other route is Traditional Chinese.
const ENGLISH_ROUTES = ['/', '/resume/en']

export const langForRoute = (pathname) => (ENGLISH_ROUTES.includes(pathname) ? 'en' : 'zh-Hant-TW')
