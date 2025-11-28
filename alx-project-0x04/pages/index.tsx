import Layout from "../components/layouts/Layout";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold mb-4">Welcome to ALX Project 0x03!</h1>
        <p className="text-lg mb-8">
          This is the home page of your Next.js application.
        </p>
        <div className="flex space-x-4">
          <a href="/about" className="bg-blue-500 text-white py-2 px-4 rounded">
            About Us
          </a>
          <a href="/contact" className="bg-green-500 text-white py-2 px-4 rounded">
            Contact
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default Home;