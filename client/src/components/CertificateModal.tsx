import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";
import livawareLogo from "@assets/Livaware-new-logotype-1_1775083908581.png";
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
      const { jsPDF } = await import('jspdf');
      
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      pdf.setFillColor(248, 250, 248);
      pdf.rect(0, 0, 297, 210, 'F');
      
      pdf.setFillColor(15, 118, 110);
      pdf.rect(0, 0, 297, 32, 'F');
      
      pdf.setFillColor(255, 255, 255);
      pdf.roundedRect(20, 8, 257, 16, 3, 3, 'F');
      
      pdf.setDrawColor(15, 118, 110);
      pdf.setLineWidth(0.5);
      pdf.roundedRect(10, 42, 277, 158, 5, 5, 'S');
      
      pdf.setDrawColor(153, 214, 207);
      pdf.setLineWidth(0.3);
      pdf.roundedRect(15, 47, 267, 148, 3, 3, 'S');

      pdf.setFontSize(16);
      pdf.setTextColor(15, 118, 110);
      pdf.text('LIVAWARE TRAINING CERTIFICATION', 148, 18, { align: 'center' });
      
      pdf.setFontSize(32);
      pdf.setTextColor(15, 118, 110);
      pdf.text('Certificate of Completion', 148, 75, { align: 'center' });
      
      pdf.setDrawColor(15, 118, 110);
      pdf.setLineWidth(0.8);
      pdf.line(85, 82, 212, 82);
      
      pdf.setFontSize(15);
      pdf.setTextColor(100, 116, 139);
      pdf.text('This certifies that', 148, 102, { align: 'center' });
      
      pdf.setFillColor(240, 253, 250);
      pdf.roundedRect(70, 108, 157, 15, 2, 2, 'F');
      pdf.setFontSize(24);
      pdf.setTextColor(15, 118, 110);
      pdf.text(learnerName, 148, 119, { align: 'center' });
      
      pdf.setFontSize(13);
      pdf.setTextColor(100, 116, 139);
      pdf.text('has successfully completed the comprehensive', 148, 136, { align: 'center' });
      
      pdf.setFontSize(17);
      pdf.setTextColor(15, 118, 110);
      pdf.text('Palliative and End of Life Care Training', 148, 147, { align: 'center' });
      
      pdf.setFillColor(20, 184, 166);
      pdf.roundedRect(130, 155, 36, 12, 2, 2, 'F');
      pdf.setFontSize(11);
      pdf.setTextColor(255, 255, 255);
      pdf.text(`Score: ${score}%`, 148, 163, { align: 'center' });
      
      pdf.setFontSize(9);
      pdf.setTextColor(100, 116, 139);
      
      pdf.text('Training Authority:', 25, 178);
      pdf.setTextColor(15, 118, 110);
      pdf.text('Livaware Training Platform', 25, 184);
      pdf.setTextColor(100, 116, 139);
      pdf.text('Evidence-based palliative care education', 25, 190);
      
      const certId = `LIV-${Date.now().toString().slice(-6)}`;
      pdf.text('Certificate ID:', 148, 178, { align: 'center' });
      pdf.setTextColor(15, 118, 110);
      pdf.text(certId, 148, 184, { align: 'center' });
      
      pdf.setTextColor(100, 116, 139);
      pdf.text('Date of Completion:', 272, 178, { align: 'right' });
      pdf.setTextColor(15, 118, 110);
      pdf.text(new Date().toLocaleDateString('en-GB'), 272, 184, { align: 'right' });
      
      pdf.setFillColor(153, 214, 207);
      pdf.circle(40, 68, 2.5, 'F');
      pdf.circle(257, 68, 2.5, 'F');
      pdf.circle(40, 168, 2, 'F');
      pdf.circle(257, 168, 2, 'F');
      
      pdf.save(`Livaware_Palliative_Care_Certificate_${learnerName.replace(/\s+/g, '_')}_${new Date().getFullYear()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between font-sans">
            Certificate of Completion
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X size={16} />
            </Button>
          </DialogTitle>
        </DialogHeader>
        <div className="p-4 sm:p-8">
          <div className="bg-gradient-to-br from-teal-50/50 via-white to-emerald-50/50 border-2 border-teal-200 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-7 bg-gradient-to-r from-teal-600 to-teal-700"></div>
            <div className="absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-200 to-transparent"></div>
            
            <div className="relative p-8 sm:p-12 text-center">
              <div className="mb-6">
                <img src={livawareLogo} alt="Livaware" className="h-8 mx-auto mb-3 opacity-90" />
                <div className="inline-block bg-white px-4 py-1.5 rounded-full shadow-sm border border-teal-100">
                  <p className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-sans">Certificate of Completion</p>
                </div>
              </div>
              
              <div className="mb-8">
                <p className="text-base text-gray-500 mb-4">This certifies that</p>
                <div className="bg-teal-50/50 border border-teal-100 rounded-xl py-4 px-6 mb-4">
                  <h2 className="text-2xl sm:text-3xl text-gray-900">{learnerName}</h2>
                </div>
                <p className="text-base text-gray-500 mb-5">has successfully completed the</p>
                <h3 className="text-xl sm:text-2xl text-teal-700 mb-5">
                  Palliative and End of Life Care Training
                </h3>
                <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
                  This evidence-based training covers pain management, symptom control, advance care planning, communication skills, and end of life care principles.
                </p>
              </div>
              <div className="flex justify-between items-end">
                <div className="text-left">
                  <div className="border-t border-gray-300 pt-2 mb-1">
                    <p className="text-xs text-gray-500">Training Coordinator</p>
                  </div>
                  <p className="text-xs text-gray-400">Livaware Healthcare</p>
                </div>
                <div className="text-center">
                  <img src={livaware_marque} alt="Official Seal" className="w-16 h-16 mx-auto mb-1 opacity-80" />
                  <p className="text-[10px] text-gray-400">Official Seal</p>
                </div>
                <div className="text-right">
                  <div className="bg-teal-50 px-3 py-2 rounded-lg mb-2 border border-teal-100">
                    <p className="text-lg font-bold text-teal-700 font-sans">{score}%</p>
                    <p className="text-[10px] text-teal-500">Final Score</p>
                  </div>
                  <div className="border-t border-gray-300 pt-2">
                    <p className="text-xs text-gray-500">{currentDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 mt-5 justify-center">
            <Button 
              onClick={downloadPDF} 
              className="bg-teal-600 hover:bg-teal-700 shadow-sm shadow-teal-600/20 rounded-lg px-6"
            >
              <Download size={16} className="mr-2" />
              Download Certificate
            </Button>
            <Button variant="outline" onClick={onClose} className="rounded-lg">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
