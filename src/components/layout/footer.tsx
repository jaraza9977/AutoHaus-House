import Link from "next/link";
import { Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
             <Link href="/" className="flex items-center gap-2">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 text-primary"
                >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
                <span className="font-headline text-xl font-bold">
                    AutoHaus & Home
                </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">Premium furniture and cars, curated for you.</p>
          </div>
          <div>
            <h3 className="font-headline font-semibold">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/furniture" className="hover:text-accent">Furniture</Link></li>
              <li><Link href="/cars" className="hover:text-accent">Cars</Link></li>
              <li><Link href="#" className="hover:text-accent">New Arrivals</Link></li>
              <li><Link href="#" className="hover:text-accent">Sales</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold">About Us</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-accent">Our Story</Link></li>
              <li><Link href="#" className="hover:text-accent">Careers</Link></li>
              <li><Link href="#" className="hover:text-accent">Press</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold">Support</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
              <li><Link href="#" className="hover:text-accent">FAQ</Link></li>
              <li><Link href="#" className="hover:text-accent">Shipping</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} AutoHaus & Home. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-accent"><Facebook size={20} /></Link>
            <Link href="#" className="hover:text-accent"><Twitter size={20} /></Link>
            <Link href="#" className="hover:text-accent"><Instagram size={20} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
