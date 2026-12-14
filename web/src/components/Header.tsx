import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">
          Bookly
        </Link>
        <button className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-800">
          Увійти
        </button>
      </div>
    </header>
  );
}
