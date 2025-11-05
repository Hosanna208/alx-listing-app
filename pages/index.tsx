import Head from "next/head";
import Button from "../components/common/Button";
import Card from "../components/common/Card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>ALX Listing App</title>
      </Head>

      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4 text-blue-700">
          Welcome to the ALX Listing App
        </h1>

        <Button label="Book Now" onClick={() => alert("Button clicked!")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          <Card
            title="Luxury Apartment"
            description="A beautiful apartment in the city center."
            imageUrl="/assets/sample.jpg"
          />
          <Card
            title="Beach House"
            description="Enjoy the sea breeze with this stunning view."
            imageUrl="/assets/sample.jpg"
          />
        </div>
      </main>
    </div>
  );
}

