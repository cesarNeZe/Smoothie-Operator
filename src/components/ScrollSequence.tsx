"use client";

import { useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const frameCount = 61;
const framePath = (index: number) =>
    `/smothie-frames/frame_${index.toString().padStart(2, "0")}_delay-0.1s.gif`;

export function ScrollSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll();

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx || !images[index]) return;

        const img = images[index];

        // Object-cover logic
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises = [];

            for (let i = 0; i < frameCount; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    img.src = framePath(i);
                    img.onload = () => resolve();
                    loadedImages[i] = img;
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    useEffect(() => {
        if (!isLoaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(Math.round(currentIndex.get()));
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => window.removeEventListener('resize', handleResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoaded, images]);

    useEffect(() => {
        if (!isLoaded) return;

        const unsubscribe = currentIndex.on("change", (latest) => {
            const index = Math.round(latest);
            renderFrame(index);
        });

        renderFrame(Math.round(currentIndex.get()));

        return () => unsubscribe();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentIndex, isLoaded, images]);

    return (
        <div className="fixed inset-0 -z-50 w-full h-full bg-background">
            <canvas ref={canvasRef} className="w-full h-full object-cover" />
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-background text-primary">
                    Loading...
                </div>
            )}
        </div>
    );
}
