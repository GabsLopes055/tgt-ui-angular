import { Injectable } from '@angular/core';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  constructor() { }

  gerarPDF(htmlContent: string, filename: string, position: 'p' | 'l' = "p") {
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'absolute';
    tempContainer.style.top = '-9999px'; // Esconde o elemento fora da viewport
    tempContainer.style.width = '210mm'; // Define a largura fixa para evitar redimensionamento inesperado
    tempContainer.innerHTML = htmlContent;
    document.body.appendChild(tempContainer);

    if(position === 'p') {
      html2canvas(tempContainer, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF({
          orientation: position,
          unit: 'mm',
          format: 'a4'
        });

        const imgWidth = 210;
        const pageHeight = 297; // Altura de uma página A4
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let yPosition = 0; // Posição Y inicial da imagem

        while (yPosition < imgHeight) {
          pdf.addImage(imgData, 'PNG', 0, -yPosition, imgWidth, imgHeight);
          yPosition += pageHeight;

          if (yPosition < imgHeight) {
            pdf.addPage(); // Adiciona uma nova página se ainda houver mais conteúdo para renderizar
          }
        }

        pdf.save(filename + '.pdf');
        document.body.removeChild(tempContainer);
      });
    } else {
      html2canvas(tempContainer, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF({
          orientation: position,
          unit: 'mm',
          format: 'a4'
        });

        const imgWidth = 297;
        const pageHeight = 210; // Altura de uma página A4
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let yPosition = 0; // Posição Y inicial da imagem

        while (yPosition < imgHeight) {
          pdf.addImage(imgData, 'PNG', 0, -yPosition, imgWidth, imgHeight);
          yPosition += pageHeight;

          if (yPosition < imgHeight) {
            pdf.addPage(); // Adiciona uma nova página se ainda houver mais conteúdo para renderizar
          }
        }

        pdf.save(filename + '.pdf');
        document.body.removeChild(tempContainer);
      });
    }




  }
}
