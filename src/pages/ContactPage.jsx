import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <div className="min-h-screen bg-secondary/5">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-secondary/10 p-8 md:p-12">
          <h1 className="font-display text-3xl font-bold text-primary mb-6">
            Contact Us
          </h1>

          <div className="space-y-4 text-gray-600">
            <div>
              <p className="text-sm text-gray-400">Name</p>
              <p className="text-lg font-medium text-primary">S JAY NITIN</p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Email</p>
              <a
                href="mailto:jaynitin33@gmail.com"
                className="text-lg text-quaternary hover:underline"
              >
                jaynitin33@gmail.com
              </a>
            </div>

            <div>
              <p className="text-sm text-gray-400">Phone</p>
              <a
                href="tel:9831912952"
                className="text-lg text-primary hover:text-quaternary transition"
              >
                9831912952
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
