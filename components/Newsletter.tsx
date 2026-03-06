"use client"
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";

 
 
 
 
export default function Newsletter () {
    const [email, setEmail] = useState("");

    const handleSubscribe =(e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            toast.success("Thanks for subscribing");
            setEmail("");
        }
        }
   return (
<section className="py-16 bg-neutral-900">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
            <div className="bg-neutral-800 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-full mb-4">
                    <Search className="h-6 w-6 text-green-500" />

                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        Navigate to the dream
                    </h2>
                    <p className="text-neutral-400 mb-8 max-w-md mx-auto">
                      Subscribe and follow our newsletter to get the latest updates and news  
                    </p>
                    <form 
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <Input 
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="flex-1 h-12 bg-neutral-700 border-neutral-600 text-white placeholder:text-neutral-400 focus:border-green-500 focus:ring-green-500"/>
                        <Button type="submit"
                        className="h-12 bg-green-500 hover:bg-green-600 text-white font-medium px-8 rounded-lg transition-colors whitespace-nowrap">Subscribe</Button>
                    </form>
                </div>
            
            </div>
            
            </div>
    </div>
</section>
   )
 }
 
 
 