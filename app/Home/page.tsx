import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is a simple home page for the e-commerce app.</p>
      <Link href="/" className="text-blue-500 hover:text-blue-700 underline">
        Back to Main Page
      </Link>
    </div>
  );
}
