import { Link } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import type { Product } from "../types/product-data";

interface ProductCardProps {
  product: Product;
  currency: string;
  delivery_fee: number;
}

export function ProductCard({ product, currency }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`} className="block">
      <Card className="group h-full overflow-hidden rounded-xl py-0 transition-all duration-300 hover:shadow-xl">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <CardContent className="flex flex-col justify-between p-3">
          <div>
            <h3 className="text-base font-semibold text-neutral-900 dark:text-white tracking-tight line-clamp-1">
              {product.title}
            </h3>

            <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3">
            <span className="text-lg font-semibold text-neutral-900 dark:text-white">
              {currency}
              {product.price}
            </span>

            <Button
              size="sm"
              variant="secondary"
              className="rounded-xl px-4"
              onClick={(e) => e.preventDefault()} // prevents link navigation
            >
              Add
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
