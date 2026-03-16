export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="border-t border-border bg-white py-10">
      <div className="container max-w-6xl mx-auto px-6 flex flex-col items-center gap-4 text-sm text-muted-foreground">
        <div className="flex flex-col sm:flex-row items-center gap-1 text-center">
          <span className="font-semibold text-foreground">
            LifeHub Research Initiative
          </span>
          <span className="hidden sm:inline text-muted-foreground/50">·</span>
          <span>
            A concept by{" "}
            <span className="font-medium text-foreground">
              Mr. Omkar Sandeep Gavhane
            </span>
          </span>
          <span className="hidden sm:inline text-muted-foreground/50">·</span>
          <span>
            Owner,{" "}
            <span className="font-medium text-foreground">
              SKD Group of Businesses
            </span>
          </span>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-2">
          <span className="text-xs text-muted-foreground/60">
            © {year} SKD Group of Businesses. All rights reserved.
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors text-xs"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
