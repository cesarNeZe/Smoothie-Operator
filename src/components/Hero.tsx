import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Smoothie3D } from "./Smoothie3D";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-16 md:pt-48 md:pb-32">
            <Smoothie3D />
            <div className="container mx-auto px-4 md:px-6 z-10">
                <div className="flex flex-col items-center text-center space-y-8">
                    <div className="space-y-4 max-w-4xl">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-foreground drop-shadow-xl">
                            Blend Your <span className="text-primary">Best Life</span>
                        </h1>
                        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed bg-background/30 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20">
                            Delicious, organic smoothies delivered to your door. Built on fruits and vegetables, ready effectively instantly.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 min-[400px]:flex-row z-10">
                        <a
                            href="#"
                            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            Get Started
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                        <a
                            href="#"
                            className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background/60 backdrop-blur-sm px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            View Menu
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
