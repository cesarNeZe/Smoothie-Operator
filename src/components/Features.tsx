import { Leaf, Clock, Heart } from "lucide-react";

const features = [
    {
        name: "Pure Ingredients",
        description: "Built on organic fruits and vegetables. No artificial anything, ever.",
        icon: Leaf,
    },
    {
        name: "Ready in Seconds",
        description: "Just add liquid and blend. Fits perfectly into your busy morning routine.",
        icon: Clock,
    },
    {
        name: "Taste Good, Do Good",
        description: "Chef-crafted recipes that taste amazing and support sustainable farming.",
        icon: Heart,
    },
];

export function Features() {
    return (
        <section className="py-24">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16 p-8 rounded-3xl bg-background/40 backdrop-blur-md shadow-sm border border-white/10">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                        Why Choose Smoothie Co?
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-xl font-medium">
                        We make healthy eating easy, delicious, and sustainable.
                    </p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <div
                            key={feature.name}
                            className="relative overflow-hidden rounded-2xl bg-white/40 dark:bg-black/40 backdrop-blur-md p-8 shadow-sm transition-all hover:scale-105 hover:bg-white/60 dark:hover:bg-black/60 border border-white/20"
                        >
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                                <feature.icon className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-foreground">{feature.name}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
