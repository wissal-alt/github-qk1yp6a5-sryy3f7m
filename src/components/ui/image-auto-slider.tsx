import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageAutoSliderProps {
  images: Array<{
    url: string;
    alt: string;
    title?: string;
    description?: string;
    onClick?: () => void;
  }>;
  duration?: number;
  pauseOnHover?: boolean;
  className?: string;
  imageClassName?: string;
  showOverlay?: boolean;
}

export function ImageAutoSlider({
  images,
  duration = 30,
  pauseOnHover = true,
  className,
  imageClassName,
  showOverlay = true,
}: ImageAutoSliderProps) {
  const tripleImages = [...images, ...images, ...images];

  return (
    <div className={cn("relative overflow-hidden w-full", className)}>
      <motion.div
        className="flex gap-4"
        animate={{
          x: [`0%`, `-${(100 / 3)}%`],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: duration,
            ease: "linear",
          },
        }}
      >
        {tripleImages.map((image, index) => (
          <div
            key={index}
            className="relative flex-shrink-0 group cursor-pointer"
            onClick={image.onClick}
            style={{
              width: '280px',
              maxWidth: '280px',
            }}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 shadow-md transition-all duration-300 hover:shadow-xl">
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
              />
              {showOverlay && (image.title || image.description) && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out p-4">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    {image.title && (
                      <h4 className="text-white font-bold text-sm mb-1 line-clamp-1" style={{ fontFamily: 'Volkhov, serif' }}>
                        {image.title}
                      </h4>
                    )}
                    {image.description && (
                      <p className="text-white/95 text-xs line-clamp-2 leading-relaxed" style={{ fontFamily: 'Tinos, serif' }}>
                        {image.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
