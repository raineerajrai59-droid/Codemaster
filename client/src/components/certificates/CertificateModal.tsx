import { Award, Download, ShieldCheck } from 'lucide-react';
import { Button, Modal } from '../ui/Primitives';

interface CertificateProps {
  open: boolean;
  onClose: () => void;
  recipientName: string;
  courseTitle: string;
  language: string;
  completedLessons: number;
  totalLessons: number;
  eligible: boolean;
}

export function CertificateModal({
  open,
  onClose,
  recipientName,
  courseTitle,
  language,
  completedLessons,
  totalLessons,
  eligible
}: CertificateProps) {
  const issuedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleDownloadSvg = () => {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="650" viewBox="0 0 1000 650">
  <rect width="1000" height="650" fill="#101114"/>
  <rect x="28" y="28" width="944" height="594" rx="16" fill="#17191E" stroke="#30333A" stroke-width="2"/>
  <text x="500" y="105" text-anchor="middle" fill="#6488FF" font-family="Arial, sans-serif" font-size="18" font-weight="bold" letter-spacing="4">CODEMASTER ACADEMY</text>
  <text x="500" y="165" text-anchor="middle" fill="#F4F4F5" font-family="Arial, sans-serif" font-size="40" font-weight="bold">Certificate of Mastery</text>
  <text x="500" y="235" text-anchor="middle" fill="#A1A1AA" font-family="Arial, sans-serif" font-size="18">This certifies that</text>
  <text x="500" y="300" text-anchor="middle" fill="#F4F4F5" font-family="Arial, sans-serif" font-size="42" font-weight="bold">${recipientName}</text>
  <line x1="250" y1="322" x2="750" y2="322" stroke="#30333A" stroke-width="1.5"/>
  <text x="500" y="375" text-anchor="middle" fill="#A1A1AA" font-family="Arial, sans-serif" font-size="18">has successfully completed all ${totalLessons} interactive lessons and debugging labs in</text>
  <text x="500" y="425" text-anchor="middle" fill="#70D6B0" font-family="Arial, sans-serif" font-size="28" font-weight="bold">${courseTitle} (${language.toUpperCase()})</text>
  <text x="200" y="545" text-anchor="middle" fill="#71717A" font-family="Arial, sans-serif" font-size="15">Issued: ${issuedDate}</text>
  <text x="800" y="545" text-anchor="middle" fill="#70D6B0" font-family="Arial, sans-serif" font-size="15">CodeMaster Verified</text>
</svg>`.trim();

    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CodeMaster-${language}-Certificate.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal open={open} onClose={onClose} title="Course Completion Certificate" maxWidth="max-w-3xl">
      <div className="rounded-xl p-8 bg-[#101114] border border-[#30333A] text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D2026] border border-[#30333A] text-[#6488FF] text-[11px] font-mono uppercase tracking-widest">
          <Award className="w-3.5 h-3.5" /> CodeMaster Credential
        </div>
        <h2 className="font-display text-3xl font-bold text-[#F4F4F5]">Certificate of Mastery</h2>
        <p className="text-sm text-[#A1A1AA]">Awarded to</p>
        <p className="font-display text-3xl font-bold text-[#70D6B0]">{recipientName}</p>
        <p className="text-sm text-[#A1A1AA] max-w-lg mx-auto">
          For completing all interactive lessons, coding drills, and test-verified debugging labs in{' '}
          <strong className="text-[#F4F4F5]">{courseTitle}</strong> ({completedLessons}/{totalLessons} lessons).
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#71717A] border-t border-[#30333A]">
          <span>Issued: {issuedDate}</span>
          <span className="inline-flex items-center gap-1 text-[#70D6B0]">
            <ShieldCheck className="w-4 h-4" />
            {eligible ? 'Verified Credential' : `Preview (${completedLessons}/${totalLessons})`}
          </span>
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onClose}>Close</Button>
        <Button size="sm" onClick={handleDownloadSvg} disabled={!eligible}>
          <Download className="w-3.5 h-3.5" />
          {eligible ? 'Download Certificate (SVG)' : 'Complete 100% to Unlock'}
        </Button>
      </div>
    </Modal>
  );
}
