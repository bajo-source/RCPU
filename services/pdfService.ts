import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Generates a PDF from a specific DOM element.
 * Processes elements with class 'pdf-page' individually to ensure perfect pagination.
 */
export const generatePdfFromElement = async (elementId: string, filename: string): Promise<void> => {
  const container = document.getElementById(elementId);
  if (!container) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  // Find all pages within the container
  const pages = container.querySelectorAll('.pdf-page');
  if (pages.length === 0) {
    console.error('No pages found with class .pdf-page');
    return;
  }

  // A4 dimensions in mm
  const pdfWidth = 210;
  const pdfHeight = 297;
  
  const pdf = new jsPDF('p', 'mm', 'a4');

  try {
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i] as HTMLElement;
      
      // Capture the page
      const canvas = await html2canvas(page, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        width: page.offsetWidth, // Lock capture dimensions
        height: page.offsetHeight,
        windowWidth: 1200 // Ensure consistent rendering context
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      
      // Add a new page to PDF if it's not the first one
      if (i > 0) {
        pdf.addPage();
      }
      
      // Add the image filling the A4 page
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Nepodarilo sa vygenerovať PDF. Skúste to prosím znova.');
  }
};