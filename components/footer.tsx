export default function Footer() {
  return (
    <footer className="flex justify-between items-center px-4 py-3 border-t border-l bg-[#FBFCFE] text-[#737373] text-[12px] leading-[20px] font-public-sans">
      {/* Left Section */}
      <div className="flex items-center gap-2">
        <span>© 2025 HelpSite Technologies LLC</span>
        <span className="text-xs font-medium">Version 00.000.000</span>
      </div>

      {/* Right Section */}
      <div className="flex gap-4">
        <a href="https://x.com/helpsiteio" className="hover:underline">
          @helpsiteio
        </a>
        <a href="/contact" className="hover:underline">
          Feedback
        </a>
        <a href="https://help.helpsite.com/contact" className="hover:underline">
          Help & Support
        </a>
        <a href="/terms" className="hover:underline">
          Terms & Privacy
        </a>
      </div>
    </footer>
  );
}
