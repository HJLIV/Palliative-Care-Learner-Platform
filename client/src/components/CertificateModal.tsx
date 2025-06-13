import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Heart, IdCard, Download, X } from "lucide-react";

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
      
      // IdCard content
      pdf.setFontSize(24);
      pdf.setTextColor(25, 118, 210); // Blue color
      pdf.text('Livaware Healthcare', 148, 40, { align: 'center' });
      
      pdf.setFontSize(18);
      pdf.setTextColor(100, 100, 100);
      pdf.text('IdCard of Completion', 148, 55, { align: 'center' });
      
      pdf.setFontSize(14);
      pdf.setTextColor(80, 80, 80);
      pdf.text('This certifies that', 148, 80, { align: 'center' });
      
      pdf.setFontSize(28);
      pdf.setTextColor(50, 50, 50);
      pdf.text(learnerName, 148, 100, { align: 'center' });
      
      pdf.setFontSize(14);
      pdf.setTextColor(80, 80, 80);
      pdf.text('has successfully completed the', 148, 120, { align: 'center' });
      
      pdf.setFontSize(20);
      pdf.setTextColor(25, 118, 210);
      pdf.text('World Class Care Core Principles Training', 148, 140, { align: 'center' });
      
      pdf.setFontSize(12);
      pdf.setTextColor(100, 100, 100);
      const description = 'This comprehensive training covers all 10 non-negotiable principles for excellence\nin healthcare delivery and demonstrates mastery of professional standards\nrequired for exceptional patient care.';
      pdf.text(description, 148, 160, { align: 'center' });
      
      pdf.setFontSize(12);
      pdf.setTextColor(80, 80, 80);
      pdf.text('Training Coordinator', 50, 185);
      pdf.text('Livaware Healthcare', 50, 195);
      
      pdf.text(`Score: ${score}%`, 148, 185, { align: 'center' });
      pdf.text('Final Assessment', 148, 195, { align: 'center' });
      
      pdf.text(new Date().toLocaleDateString(), 246, 185, { align: 'center' });
      pdf.text('Date of Completion', 246, 195, { align: 'center' });
      
      pdf.save(`Livaware_Certificate_${learnerName.replace(/\s+/g, '_')}.pdf`);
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
            IdCard of Completion
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X size={16} />
            </Button>
          </DialogTitle>
        </DialogHeader>
        <div className="p-8">
          <div className="bg-gradient-to-br from-slate-50 to-slate-200 border-4 border-blue-600 rounded-xl p-12 text-center">
            <div className="border-4 border-blue-600 rounded-lg p-8">
              <div className="mb-8">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-white" size={24} />
                </div>
                <h1 className="text-3xl font-bold text-blue-600 mb-2">Livaware</h1>
                <p className="text-gray-600">IdCard of Completion</p>
              </div>
              <div className="mb-8">
                <p className="text-lg text-gray-700 mb-4">This certifies that</p>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">{learnerName}</h2>
                <p className="text-lg text-gray-700 mb-6">has successfully completed the</p>
                <h3 className="text-2xl font-semibold text-blue-600 mb-6">
                  World Class Care Core Principles Training
                </h3>
                <p className="text-gray-600 mb-8">
                  This comprehensive training covers all 10 non-negotiable principles for excellence in healthcare delivery and demonstrates mastery of professional standards required for exceptional patient care.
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
                  <div className="w-20 h-20 border-2 border-blue-600 rounded-full flex items-center justify-center mb-2">
                    <IdCard className="text-blue-600" size={32} />
                  </div>
                  <p className="text-xs text-gray-500">Official Seal</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">{currentDate}</p>
                  <p className="text-sm text-gray-600">Date of Completion</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center space-x-4">
            <Button onClick={downloadPDF} className="bg-blue-600 hover:bg-blue-700">
              <Download className="mr-2" size={16} />
              Download PDF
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
