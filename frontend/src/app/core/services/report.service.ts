import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Injectable({ providedIn: 'root' })
export class ReportService {
  exportPatientPDF(patient: any) {
    const doc = new jsPDF();
    doc.text('Patient Report', 14, 20);
    autoTable(doc, { html: '#patientTable' });
    doc.save(`${patient.name}_report.pdf`);
  }
}
