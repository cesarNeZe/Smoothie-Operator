import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-background border-t border-border">
            <div className="container px-4 md:px-6 py-12 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Smoothie Co.</h3>
                        <p className="text-sm text-muted-foreground">
                            Making healthy eating accessible to everyone, everywhere.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/smoothies" className="hover:text-primary">Smoothies</Link></li>
                            <li><Link href="/bowls" className="hover:text-primary">Bowls</Link></li>
                            <li><Link href="/bundles" className="hover:text-primary">Bundles</Link></li>
                            <li><Link href="/gift-cards" className="hover:text-primary">Gift Cards</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/sustainability" className="hover:text-primary">Sustainability</Link></li>
                            <li><Link href="/careers" className="hover:text-primary">Careers</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-muted-foreground hover:text-primary">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Smoothie Co. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
