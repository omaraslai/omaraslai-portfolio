import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  return (
    <nav className="border-b border-gray-100 dark:border-gray-900">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="text-base font-normal tracking-wide ">
            Omar Aslai
          </Link>

          <div className="flex items-center gap-8">
            <Link href="/about" className="text-sm ">
              About
            </Link>
            <Link href="/essays" className="text-sm ">
              Essays
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
