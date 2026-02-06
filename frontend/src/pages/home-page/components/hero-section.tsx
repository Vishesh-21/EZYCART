import { motion } from "motion/react";
import { Button } from "../../../components/ui/button";

export default function HeroSection() {
  const products = [
    {
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      title: "Premium Sneakers",
      description: "Comfort meets performance for everyday wear.",
      large: true,
    },
    {
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
      title: "Minimal Fashion",
      description: "Timeless style for modern living.",
    },
    {
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
      title: "Smart Gadgets",
      description: "Upgrade your digital lifestyle.",
    },
    {
      image: "https://images.unsplash.com/photo-1503602642458-232111445657",
      title: "Home Essentials",
      description: "Designed to elevate your space.",
    },
    {
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      title: "Luxury Watches",
      description: "Precision crafted for bold personalities.",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white dark:bg-neutral-950 overflow-hidden ">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 md:gap-0 items-center">
        {/* Left Content */}
        <LeftContent />
        {/* Right Bento Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 auto-rows-[160px]"
        >
          {products.map((product, index) => (
            <BentoCard
              key={index}
              image={product.image}
              title={product.title}
              description={product.description}
              large={product.large}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

///left part of the hero section

interface LeftContentProps {
  title?: string;
  subtitle?: string;
  brand?: string;
  description?: string;
}

export function LeftContent({
  title = "Elevate Your Shopping",
  subtitle = "with",
  brand = "EzyCart",
  description = "Discover curated collections crafted for modern lifestyles. Seamless experience. Effortless shopping.",
}: LeftContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="md:space-y-6 space-y-2"
    >
      {/* Small Badge */}
      <div className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 px-3 py-1 text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-900">
        Modern Shopping Experience
      </div>

      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
        {title}
        <span className="block mt-2 text-neutral-400">
          {subtitle}{" "}
          <span className="bg-linear-to-r from-cyan-600 to-orange-500 bg-clip-text text-transparent font-bold">
            {brand}
          </span>
        </span>
      </h1>

      {/* Description */}
      <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
        {description}
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 pt-2">
        <Button className="px-8 py-6 rounded-xl cursor-pointer">
          Shop Now
        </Button>

        <Button
          variant="outline"
          className="px-8 py-6 rounded-xl cursor-pointer border-neutral-300 dark:border-neutral-700"
        >
          Browse Products
        </Button>
      </div>
    </motion.div>
  );
}

//Binto grid components
interface BentoCardProps {
  image: string;
  title: string;
  description: string;
  large?: boolean;
}

export const BentoCard = ({
  image,
  title,
  description,
  large,
}: BentoCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`relative group overflow-hidden rounded-2xl ${
        large ? "row-span-2" : ""
      }`}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500" />

      {/* Text */}
      <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition duration-500">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-neutral-200">{description}</p>
      </div>
    </motion.div>
  );
};
