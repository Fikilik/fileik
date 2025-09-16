import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Lock, Eye, Database } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";
import AnimatedSection from "@/components/AnimatedSection";

export default function Privacy() {
  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <BrandLogo />
            <div className="hidden md:flex space-x-8">
              <Link
                to="/"
                className="text-gray-600 hover:text-black transition-colors font-semibold"
              >
                Home
              </Link>
              <Link
                to="/faq"
                className="text-gray-600 hover:text-black transition-colors font-semibold"
              >
                FAQ
              </Link>
              <Link
                to="/contact"
                className="text-gray-600 hover:text-black transition-colors font-semibold"
              >
                Contact
              </Link>
              <Link to="/privacy" className="text-black font-black">
                Privacy
              </Link>
            </div>
            <Button
              onClick={handleBackClick}
              variant="outline"
              size="sm"
              className="rounded-xl border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection animation="fade-up">
            <h1 className="font-display text-4xl md:text-6xl font-black mb-6 leading-tight">
              Privacy
              <br />
              <span className="text-brand">Policy</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto font-semibold">
              Your privacy is important to us. Learn how we protect and handle your personal information.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="bg-blue-50 border border-blue-200 rounded-3xl p-8 mb-12">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-blue-800">Our Commitment</h2>
                  <p className="text-blue-700 font-semibold">Your data is safe with us</p>
                </div>
              </div>
              <p className="text-blue-700 font-semibold leading-relaxed">
                We collect minimal information necessary for fraud prevention and service delivery. 
                We never charge your card without explicit consent and do not store payment details permanently.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-12">
            <AnimatedSection animation="fade-up">
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Database className="w-6 h-6 text-brand" />
                  <h3 className="text-2xl font-black">Information We Collect</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-black mb-2">Card Information</h4>
                    <p className="text-gray-600 font-semibold">
                      We temporarily collect card details for verification purposes only. This includes card number, 
                      expiry date, CVV, and cardholder name. This information is used solely for fraud prevention 
                      and is not stored permanently.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Contact Information</h4>
                    <p className="text-gray-600 font-semibold">
                      When you contact us, we may collect your name, email address, and message content 
                      to provide customer support.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Usage Data</h4>
                    <p className="text-gray-600 font-semibold">
                      We collect anonymous usage statistics to improve our service, including page views, 
                      browser type, and general location (country level).
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Lock className="w-6 h-6 text-brand" />
                  <h3 className="text-2xl font-black">How We Protect Your Data</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-black mb-2">Encryption</h4>
                    <p className="text-gray-600 font-semibold">
                      All data transmission is protected using SSL/TLS encryption. Your information 
                      is encrypted both in transit and at rest.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Limited Access</h4>
                    <p className="text-gray-600 font-semibold">
                      Only authorized personnel have access to your information, and only when necessary 
                      for fraud prevention or customer support.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Data Minimization</h4>
                    <p className="text-gray-600 font-semibold">
                      We collect only the minimum information required for our services and delete 
                      unnecessary data regularly.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Eye className="w-6 h-6 text-brand" />
                  <h3 className="text-2xl font-black">Your Rights</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-black mb-2">Access and Correction</h4>
                    <p className="text-gray-600 font-semibold">
                      You have the right to access and correct any personal information we hold about you.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Data Deletion</h4>
                    <p className="text-gray-600 font-semibold">
                      You can request deletion of your personal data at any time by contacting our support team.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Opt-out</h4>
                    <p className="text-gray-600 font-semibold">
                      You can opt out of non-essential data collection and marketing communications at any time.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={600}>
              <div className="bg-gray-50 rounded-3xl p-8">
                <h3 className="text-2xl font-black mb-6">Important Notes</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <h4 className="font-black mb-2 text-green-800">No Charges Policy</h4>
                    <p className="text-gray-600 font-semibold">
                      We never charge your card. Card verification is used only for fraud prevention 
                      and to ensure one bonus per person.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <h4 className="font-black mb-2 text-blue-800">Data Retention</h4>
                    <p className="text-gray-600 font-semibold">
                      Card information is deleted within 24 hours of verification. Contact information 
                      is retained only as long as necessary for customer support.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <h4 className="font-black mb-2 text-red-800">Third-Party Sharing</h4>
                    <p className="text-gray-600 font-semibold">
                      We do not sell, rent, or share your personal information with third parties for 
                      marketing purposes.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Section */}
          <AnimatedSection animation="fade-up" delay={800}>
            <div className="mt-16 text-center">
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-black mb-4">Questions About Privacy?</h3>
                <p className="text-gray-600 mb-6 font-semibold">
                  If you have any questions about this privacy policy or how we handle your data, 
                  please don't hesitate to contact us.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    asChild
                    className="bg-brand hover:bg-brand/90 text-black rounded-2xl font-black"
                  >
                    <Link to="/contact">Contact Support</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-2xl font-bold border-gray-300"
                  >
                    <Link to="/">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Homepage
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-400 font-semibold">
            Last updated: January 2025 • © 2025 deliverby — All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
