'use client'
import Link from 'next/link'
import React from 'react'
import { Button } from '@/components/ui/button';
import { Menu } from "lucide-react";

export default function Header() {

  return (
   <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-neutral-900 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">S</span></div>
                <span className="text-xl font-bold text-neutral-900">shortify<span className="text-green-500">pro</span></span></Link>
         
         
   <nav className='hidden md:flex items-center space-x-8'>
    <Link href="#features" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Features</Link>
    <Link href="#how" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">How it works</Link>
    <Link href="#pricing" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Pricing</Link>
    <Link href="#faq" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">FAQ</Link>
   </nav>

   <div className=" flex items-center space-x-4">
    <Button variant="default" className="hidden md:inline-flex bg-neutral-900 hover:bg-neutral-800 text-white rounded-full px-6">Get Started</Button>

   <Button variant="ghost" size="icon" className="md:hidden"> <Menu className="h-5 w-5" /></Button>
   </div>
   </div>
    </div>
   </header>
  )
}


