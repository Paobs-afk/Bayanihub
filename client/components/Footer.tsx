export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E5E5E5] bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-20 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[#525252] text-sm font-normal leading-5 tracking-[-0.5px]">
          © 2025 Admin Portal. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-[#525252] text-sm font-normal leading-5 tracking-[-0.5px] hover:text-[#171717] transition-colors">
            Help Center
          </a>
          <a href="#" className="text-[#525252] text-sm font-normal leading-5 tracking-[-0.5px] hover:text-[#171717] transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-[#525252] text-sm font-normal leading-5 tracking-[-0.5px] hover:text-[#171717] transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
