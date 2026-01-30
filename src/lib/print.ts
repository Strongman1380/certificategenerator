type PrintOrientation = 'landscape' | 'portrait'

const PRINT_STYLE_ID = 'dynamic-print-page-size'

const pageRulesByOrientation: Record<PrintOrientation, string> = {
  landscape: `
    @page {
      size: 11in 8.5in landscape;
      margin: 0;
    }
    /* Ensure named page used by certificates also respects landscape */
    @page certificate-landscape {
      size: 11in 8.5in landscape;
      margin: 0;
    }
  `,
  portrait: `
    @page {
      size: 8.5in 11in portrait;
      margin: 0;
    }
    /* Training and DHHS named pages */
    @page training-portrait {
      size: 8.5in 11in portrait;
      margin: 0;
    }
    @page dhhs-portrait {
      size: 8.5in 11in portrait;
      margin: 0;
    }
  `
}

// Injects a temporary @page rule so each print job enforces its own orientation.
export function printWithOrientation(orientation: PrintOrientation) {
  const existingStyle = document.getElementById(PRINT_STYLE_ID)
  existingStyle?.remove()

  const style = document.createElement('style')
  style.media = 'print'
  style.id = PRINT_STYLE_ID
  style.textContent = `
    @media print {
      ${pageRulesByOrientation[orientation]}
    }
  `
  document.head.appendChild(style)

  // Flag orientation on the <html> element so CSS can size the canvas consistently.
  const html = document.documentElement
  html.dataset.printOrientation = orientation

  const cleanup = () => style.remove()

  const handleAfterPrint = () => {
    cleanup()
    delete html.dataset.printOrientation
    window.removeEventListener('afterprint', handleAfterPrint)
  }

  window.addEventListener('afterprint', handleAfterPrint)

  requestAnimationFrame(() => {
    try {
      window.print()
    } catch (error) {
      console.error('Print failed', error)
      handleAfterPrint()
    }
    setTimeout(handleAfterPrint, 1000)
  })
}
