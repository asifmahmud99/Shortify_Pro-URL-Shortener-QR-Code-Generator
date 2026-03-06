import React from 'react'
import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <div className="flex items-center space-x-2 mb-4">
                        <div className="w-8 h-8 bg-neutral-900 rounded-full flex items-center justify-center">
                           <span className="text-white text-sm font-bold">S</span> </div>
                           <span className="text-xl font-bold text-neutral-900">
                shortify<span className="text-green-500">pro</span>
              </span>
                    </div>
                    <p className="text-sm text-neutral-600 mb-4">Shorten links, track clicks, and share QR codes with the most powerful URL shortener.</p>
                    <div className="flex space-x-4">
                        <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors"> <Facebook className="h-5 w-5"  /></Link>
                        <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors"> <Twitter className="h-5 w-5"  /></Link>
                        <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors"> <Instagram className="h-5 w-5"  /></Link>
                        <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors"> <Linkedin className="h-5 w-5"  /></Link>
                        </div>
                        </div>


                        <div>
                            <h3 className="font-semibold text-neutral-900 mb-4">Product</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Features</Link>

                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Pricing</Link>

                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">API</Link>

                                </li>
                                <li>
                                    <Link href="#" className=" text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Integrations</Link>

                                </li>

                            </ul>

                        </div>
                        <div>
                            <h3 className="font-semibold text-neutral-900 mb-4">Company</h3> 
                            <ul className="space-y-2">
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">About Us</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Blog</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Career</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Contact</Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-neutral-900 mb-4">Legal</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Privacy Policy</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Terms of Service</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Cookie Policy</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">GDPR</Link>
                                </li>
                            </ul>
                        </div>
                        </div>
                        
                        
                        <div className="border-t border-neutral-200 pt-8">
                            <p className="text-sm text-neutral-600 text-center">
                             © 2024, All rights reserved - Powered by{' '}
                             <Link href="#" className="text-neutral-900 hover:underline">ShortifyPro</Link>
                             </p>
                        
            </div>
        </div>
    </footer>
  )
}


