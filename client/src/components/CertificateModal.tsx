import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";
import livawareLogo from "@/assets/livaware-logo.png";
import livaware_marque from "@/assets/livaware-marque.svg";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  learnerName: string;
  score: number;
}

export default function CertificateModal({ isOpen, onClose, learnerName, score }: CertificateModalProps) {
  const currentDate = new Date().toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });

  const downloadPDF = async () => {
    try {
      // Import jsPDF dynamically
      const { jsPDF } = await import('jspdf');
      
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      // Set background gradient effect with rectangles
      pdf.setFillColor(240, 248, 255); // Light blue background
      pdf.rect(0, 0, 297, 210, 'F');
      
      // Header decoration
      pdf.setFillColor(37, 99, 235); // Blue header
      pdf.rect(0, 0, 297, 35, 'F');
      
      // White title area
      pdf.setFillColor(255, 255, 255);
      pdf.roundedRect(20, 10, 257, 15, 3, 3, 'F');
      
      // Certificate border
      pdf.setDrawColor(37, 99, 235);
      pdf.setLineWidth(0.5);
      pdf.roundedRect(10, 45, 277, 155, 5, 5, 'S');
      
      // Inner decorative border
      pdf.setDrawColor(147, 197, 253);
      pdf.setLineWidth(0.3);
      pdf.roundedRect(15, 50, 267, 145, 3, 3, 'S');

      // Title
      pdf.setFontSize(18);
      pdf.setTextColor(255, 255, 255);
      pdf.text('LIVAWARE TRAINING CERTIFICATION', 148, 20, { align: 'center' });
      
      // Certificate header
      pdf.setFontSize(32);
      pdf.setTextColor(37, 99, 235);
      pdf.text('Certificate of Completion', 148, 75, { align: 'center' });
      
      // Decorative line
      pdf.setDrawColor(37, 99, 235);
      pdf.setLineWidth(1);
      pdf.line(80, 85, 217, 85);
      
      // Achievement statement
      pdf.setFontSize(16);
      pdf.setTextColor(75, 85, 99);
      pdf.text('This certifies that', 148, 105, { align: 'center' });
      
      // Learner name with decorative background
      pdf.setFillColor(254, 249, 195); // Light yellow background for name
      pdf.roundedRect(70, 112, 157, 15, 2, 2, 'F');
      pdf.setFontSize(24);
      pdf.setTextColor(37, 99, 235);
      pdf.text(learnerName, 148, 122, { align: 'center' });
      
      // Achievement details
      pdf.setFontSize(14);
      pdf.setTextColor(75, 85, 99);
      pdf.text('has successfully completed the comprehensive', 148, 140, { align: 'center' });
      
      pdf.setFontSize(18);
      pdf.setTextColor(37, 99, 235);
      pdf.text('Comprehensive Palliative and End of Life Care Training', 148, 150, { align: 'center' });
      
      // Score badge
      pdf.setFillColor(34, 197, 94); // Green background for score
      pdf.roundedRect(130, 160, 36, 12, 2, 2, 'F');
      pdf.setFontSize(12);
      pdf.setTextColor(255, 255, 255);
      pdf.text(`Score: ${score}%`, 148, 168, { align: 'center' });
      
      // Bottom section with credentials
      pdf.setFontSize(10);
      pdf.setTextColor(75, 85, 99);
      
      // Left side - Training details
      pdf.text('Training Authority:', 25, 180);
      pdf.setTextColor(37, 99, 235);
      pdf.text('Livaware Training Platform', 25, 186);
      pdf.setTextColor(75, 85, 99);
      pdf.text('Evidence-based palliative care education', 25, 192);
      
      // Center - Certificate ID
      const certId = `LIV-${Date.now().toString().slice(-6)}`;
      pdf.text('Certificate ID:', 148, 180, { align: 'center' });
      pdf.setTextColor(37, 99, 235);
      pdf.text(certId, 148, 186, { align: 'center' });
      
      // Right side - Date
      pdf.setTextColor(75, 85, 99);
      pdf.text('Date of Completion:', 272, 180, { align: 'right' });
      pdf.setTextColor(37, 99, 235);
      pdf.text(new Date().toLocaleDateString('en-GB'), 272, 186, { align: 'right' });
      
      // Bottom decorative elements
      pdf.setFillColor(147, 197, 253);
      pdf.circle(40, 70, 3, 'F');
      pdf.circle(257, 70, 3, 'F');
      pdf.circle(40, 170, 2, 'F');
      pdf.circle(257, 170, 2, 'F');
      
      pdf.save(`Livaware_Palliative_Care_Certificate_${learnerName.replace(/\s+/g, '_')}_${new Date().getFullYear()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Certificate of Completion
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X size={16} />
            </Button>
          </DialogTitle>
        </DialogHeader>
        <div className="p-8">
          <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 border-2 border-blue-200 rounded-xl shadow-2xl relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-r from-blue-600 to-blue-800"></div>
            <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
            
            {/* Certificate content */}
            <div className="relative p-12 text-center">
              <div className="mb-6">
                <img src={livawareLogo} alt="Livaware" className="h-10 mx-auto mb-3" />
                <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm border border-blue-200">
                  <p className="text-sm font-medium text-blue-700 uppercase tracking-wide">Certificate of Completion</p>
                </div>
              </div>
              
              <div className="mb-8">
                <p className="text-lg text-gray-600 mb-4">This certifies that</p>
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg py-4 px-6 mb-4">
                  <h2 className="text-3xl font-bold text-gray-900">{learnerName}</h2>
                </div>
                <p className="text-lg text-gray-600 mb-6">has successfully completed the</p>
                <h3 className="text-2xl font-semibold text-blue-600 mb-6">
                  Comprehensive Palliative and End of Life Care Training
                </h3>
                <p className="text-gray-600 mb-8">
                  This evidence-based training covers pain management, symptom control, advance care planning, communication skills, and end of life care principles with competency demonstrated through 80% assessment achievement.
                </p>
              </div>
              <div className="flex justify-between items-end">
                <div className="text-left">
                  <div className="border-t border-gray-400 pt-2 mb-2">
                    <p className="text-sm text-gray-600">Training Coordinator</p>
                  </div>
                  <p className="text-sm text-gray-500">Livaware Healthcare</p>
                </div>
                <div className="text-center">
                  <img src={livaware_marque} alt="Official Seal" className="w-20 h-20 mx-auto mb-2" />
                  <p className="text-xs text-gray-500">Official Seal</p>
                </div>
                <div className="text-right">
                  <div className="bg-green-100 px-3 py-2 rounded-lg mb-2">
                    <p className="text-lg font-bold text-green-800">{score}%</p>
                    <p className="text-xs text-green-600">Final Score</p>
                  </div>
                  <div className="border-t border-gray-400 pt-2">
                    <p className="text-sm text-gray-600">{currentDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 mt-6 justify-center">
            <Button 
              onClick={downloadPDF} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 flex items-center gap-2"
            >
              <Download size={16} />
              Download Certificate
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}