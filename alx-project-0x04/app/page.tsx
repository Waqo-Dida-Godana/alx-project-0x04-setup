import Layout from "../components/layouts/Layout";

const HomePage = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold mb-4">Welcome to ALX Project 0x03!</h1>
        <p className="text-lg mb-8">
          This is the home page of your Next.js application. Explore the features and enjoy your stay!
        </p>
      </div>
    </Layout>
  );
};

export default HomePage;