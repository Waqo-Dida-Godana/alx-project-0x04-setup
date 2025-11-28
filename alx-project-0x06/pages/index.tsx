import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Welcome to ALX Project 0x06!</h1>
      <p className="text-lg mb-8">
        This is the home page of your Next.js application.
      </p>
      <div className="flex space-x-4">
        <Link href="/counter-app" className="bg-blue-500 text-white py-2 px-4 rounded">
          Counter App
        </Link>
      </div>
    </div>
  );
}
