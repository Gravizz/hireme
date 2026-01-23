'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-background py-6">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-8">
        <p className="text-center text-sm text-muted-foreground md:text-left">
          &copy; {currentYear} The Collection. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          {/* Add social links here if needed */}
          <p className="text-sm text-muted-foreground">
            Designed & Built by Preechapong
          </p>
        </div>
      </div>
    </footer>
  );
}
