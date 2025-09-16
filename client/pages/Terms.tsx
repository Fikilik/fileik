import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, AlertTriangle, CheckCircle, Info } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";
import AnimatedSection from "@/components/AnimatedSection";

export default function Terms() {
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
              <Link to="/terms" className="text-black font-black">
                Terms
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
              Terms of
              <br />
              <span className="text-brand">Service</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto font-semibold">
              Please read these terms carefully before using our delivery discount service.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="bg-green-50 border border-green-200 rounded-3xl p-8 mb-12">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-green-800">Service Overview</h2>
                  <p className="text-green-700 font-semibold">What we provide</p>
                </div>
              </div>
              <p className="text-green-700 font-semibold leading-relaxed">
                deliverby provides promotional codes for delivery services. 
                We verify users through secure card validation to prevent fraud and ensure fair distribution of discounts.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-12">
            <AnimatedSection animation="fade-up">
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <FileText className="w-6 h-6 text-brand" />
                  <h3 className="text-2xl font-black">Service Terms</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-black mb-3">Promotional Codes</h4>
                    <ul className="space-y-2 text-gray-600 font-semibold">
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>Promo codes are valid for one-time use per user</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>Codes work with partner delivery services only</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>Minimum order amount may apply (typically €25)</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>Codes cannot be combined with other offers unless specified</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-black mb-3">User Eligibility</h4>
                    <ul className="space-y-2 text-gray-600 font-semibold">
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>Service is available to users 18 years and older</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>One bonus per person (enforced through card verification)</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-brand font-black">•</span>
                        <span>Available in supported countries and cities only</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <AlertTriangle className="w-6 h-6 text-brand" />
                  <h3 className="text-2xl font-black">Important Disclaimers</h3>
                </div>
                <div className="space-y-6">
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <h4 className="font-black mb-2 text-red-800">No Charges Policy</h4>
                    <p className="text-red-700 font-semibold">
                      We never charge your card. Card information is used solely for identity verification 
                      and fraud prevention. Your payment details are not stored permanently.
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <h4 className="font-black mb-2 text-blue-800">Service Availability</h4>
                    <p className="text-blue-700 font-semibold">
                      Promo codes are subject to availability and partner terms. We cannot guarantee 
                      that codes will work in all situations or with all partner services.
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <h4 className="font-black mb-2 text-gray-800">Third-Party Services</h4>
                    <p className="text-gray-700 font-semibold">
                      Delivery services (Wolt, Uber Eats, etc.) are independent third parties. 
                      We are not responsible for their service quality, delivery times, or policies.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Info className="w-6 h-6 text-brand" />
                  <h3 className="text-2xl font-black">User Responsibilities</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-black mb-2">Accurate Information</h4>
                    <p className="text-gray-600 font-semibold">
                      You must provide accurate and truthful information when using our service. 
                      False information may result in service termination.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Proper Use</h4>
                    <p className="text-gray-600 font-semibold">
                      Promo codes must be used in accordance with partner service terms. 
                      Misuse or fraudulent activity is prohibited.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Account Security</h4>
                    <p className="text-gray-600 font-semibold">
                      You are responsible for keeping your account information secure and 
                      notifying us of any unauthorized use.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={600}>
              <div className="bg-gray-50 rounded-3xl p-8">
                <h3 className="text-2xl font-black mb-6">Limitation of Liability</h3>
                <div className="space-y-4 text-gray-600 font-semibold">
                  <p>
                    deliverby provides promo codes "as is" without warranties. We are not liable for:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start space-x-2">
                      <span className="text-gray-400">•</span>
                      <span>Failed or expired promo codes</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gray-400">•</span>
                      <span>Third-party service issues or disputes</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gray-400">•</span>
                      <span>Changes in partner service terms</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gray-400">•</span>
                      <span>Service interruptions or technical issues</span>
                    </li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={800}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-black mb-6">Contact and Disputes</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-black mb-2">Customer Support</h4>
                    <p className="text-gray-600 font-semibold">
                      For questions or issues, contact our support team at support@deliverby.com
                      or through our contact form. We aim to respond within 24 hours.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black mb-2">Dispute Resolution</h4>
                    <p className="text-gray-600 font-semibold">
                      Any disputes will be resolved through good faith negotiation. 
                      If resolution is not possible, disputes will be handled according to applicable law.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Section */}
          <AnimatedSection animation="fade-up" delay={1000}>
            <div className="mt-16 text-center">
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-black mb-4">Questions About These Terms?</h3>
                <p className="text-gray-600 mb-6 font-semibold">
                  If you have questions about these terms of service or need clarification, 
                  please contact our support team.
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
