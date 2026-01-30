import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-secondary pt-16 pb-8 border-t border-rose-100">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-heading font-bold text-primary mb-4">The Cake Aroma</h2>
                    <p className="text-foreground/80 max-w-md mb-6 leading-relaxed">
                        Crafting moments of sweetness for your most cherished celebrations. Experience the elegance of taste with our bespoke cakes and confections.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-colors shadow-sm">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="p-2 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-colors shadow-sm">
                            <Facebook size={20} />
                        </a>
                        <a href="#" className="p-2 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-colors shadow-sm">
                            <Twitter size={20} />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-heading font-bold text-foreground mb-6">Quick Links</h3>
                    <ul className="space-y-3">
                        {[
                            { name: 'Shop Collection', href: '/shop' },
                            { name: 'Our Story', href: '/about' },
                            { name: 'Gallery', href: '/gallery' },
                            { name: 'Contact Us', href: '/contact' },
                        ].map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="text-foreground/80 hover:text-primary transition-colors">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-heading font-bold text-foreground mb-6">Contact Us</h3>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3 text-foreground/80">
                            <MapPin size={18} className="text-primary" />
                            <span>123 Baker Street, Sweet City</span>
                        </li>
                        <li className="flex items-center gap-3 text-foreground/80">
                            <Phone size={18} className="text-primary" />
                            <span>+1 (234) 567-890</span>
                        </li>
                        <li className="flex items-center gap-3 text-foreground/80">
                            <Mail size={18} className="text-primary" />
                            <span>hello@thecakearoma.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto pt-8 border-t border-rose-200 text-center text-sm text-foreground/60">
                © {new Date().getFullYear()} The Cake Aroma. All rights reserved.
            </div>
        </footer>
    );
}
