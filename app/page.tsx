import Header from "@/components/Header";
import Footer from "@/components/Footer";
import UrlShortener from "@/components/UrlShortener";
import FAQ from "@/components/FAQ";
import Newsletter from "@/components/Newsletter";
import { Button } from "@/components/ui/button";

import Image from "next/image";
import { BarChart3, QrCode, Lock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main className="pt-16">
        <section className="relative py-20 md:py-28 bg-gradient-to-bfrom-white to-neutral-50 overflow-hidden">
          <div className="absolute top-20 right-10 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-10 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="inline-block mb-4 px-4 py-2 bg-green-50 rounded-full">
                  <p className="text-sm font-medium text-green-700">#1 URL Shortener Platform</p>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">Url shortener and
                  <br />
                  QR code generator
                </h1>
                <p className="text-lg text-neutral-600 mb-8 max-w-xl leading-relaxed">Make your URLs shorter and trackable. Generate QR codes and share anywhere you want. Our URL shortener has all the features you need.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="h-12 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-8 rounded-lg transition-colors">
                    Get Started
                  </Button>
                  <Button variant="outline"
                  className="h-12 border-neutral-300 hover:bg-neutral-100 font-medium px-8 rounded-lg transition-colors">
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-brfrom-neutral-100 to-neutral-200 ">
                    <img src="https://images.pexels.com/photos/3760809/pexels-photo-3760809.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Happy User"
                    className="w-full h-full object-cover"/>

                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-green-500 rounded-3xl opacity-20 blur-2xl"></div>
              </div>
            </div>
          </div>
          <div>
            <UrlShortener />
          </div>
        </section>

        
        <section id="features" className="py-20 bg-white">
               <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                  <div className="relative order-2 lg:order-1">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      <div className="absolute inset-0 from-green-50 to-green-100/50"></div>
                      <div className="w-full h-full object-cover">
                        <img src="https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Customization features" className="w-full h-full object-cover" />
                      </div>
                       </div>
                       <div className="absolute -top-6 -right-6 w-32 h-32 bg-green-500/20 rounded-full"></div>
                       <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-green-500/20 rounded-full"></div>
                       </div>
                       <div className="order-1 lg:order-2">
                        <div className="inline-block mb-4 px-4 py-2 bg-neutral-100 rounded-full">
                          <p className="text-xs font-medium text-neutral-600 uppercase tracking-wide">Customization</p>

                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Customize URLs
                          <br />of <span className="text-green-500">your way</span>
                        </h2>
                        <p className="text-lg text-neutral-600 mb-8 leading-relaxed">Create short URLs that match your brand. Customize slugs, add your own domain, and make links that people trust and remember. Full control over your shortened URLs.</p>
                        <Button className="h-12 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-8 rounded-lg transition-colors">Explore</Button>
                       </div>
                    </div>


                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                     <div>
                      <div className="inline-block mb-4 px-4 py-2 bg-neutral-100 rounded-full">
                        <p className="text-xs font-medium text-neutral-600 uppercase tracking-wide">Analytics</p>
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                        Customize URLs
                        <br />
                        of <span className="text-green-500">your way</span>
                      </h2>
                      <p className="text-lg text-neutral-600 mb-8 leading-relaxed">Track every click with detailed analytics. See where your traffic comes from, when people click, and optimize your marketing campaigns with real-time data insights.</p>
                      <Button className="h-12 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-8 rounded-lg transition-colors">Explore</Button>
                     </div>

                     <div className="relative">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-linear-to-br from-green-50 to-green-100/50"></div>
                      <div className="relative aspect-4/3">
                        <img src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Analytics features" className="w-full h-full object-cover" />
                      </div>
                     </div>
                     <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>

                    </div>

               </div>
               </div>
          </section>

          <section className="py-20 bg-linear-to-br from-white to-green-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Shorten Your Links.Expand Your Reach
                  <br />
                  <span className="text-green-500">Create powerful, trackable short URLs in seconds</span>
                </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-neutral-100">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                      <QrCode className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-3">Instant QR Code Generation</h3>
                      <p className="text-neutral-600 leading-relaxed">Generate QR codes instantly for any shortened URL. Perfect for print materials, presentations, and offline marketing campaigns.</p>
                      </div>

                      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-neutral-100">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                      <BarChart3 className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-3">Advanced Real-Time Analytics</h3>
                      <p className="text-neutral-600 leading-relaxed">Real-time analytics and detailed insights about your link performance. Track clicks, locations, and referral sources.</p>
                      </div>

                      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-neutral-100">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                      <Lock className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-3">Enterprise-Grade Security</h3>
                      <p className="text-neutral-600 leading-relaxed">Enterprise-grade security with SSL encryption. Your links and data are protected with the highest security standards.</p>
                      </div>
                      </div>

                      <div className="mt-20 relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
                          <div className="aspect-video">
                          <img src="https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Team collaboration"
                          className="w-full h-full object-cover" />
                          </div>

                        </div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -z-10"></div>
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -z-10"></div>

                      </div>

                </div>
          </section>

          <FAQ />

          <Newsletter />

      </main>
      <Footer />
    </div>
  );
}
