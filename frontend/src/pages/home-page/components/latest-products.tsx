import { useContext, useEffect, useState } from "react";
import { Container } from "../../../components/container";
import { Heading } from "../../../components/heading";
import { ShopContext } from "../../../context/shop-context";
import { ProductCard } from "../../../components/product-card";

export const LatestProducts = () => {
  // @ts-ignore
  const { products, currency, delivery_fee } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 6));
  }, [products]);

  return (
    <Container className="md:mt-8">
      <Heading
        title="New Arrivals"
        subtitle="Discover the latest additions to our collection."
        align="center"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {latestProducts.map((product, index) => (
          <ProductCard
            key={index}
            product={product}
            currency={currency}
            delivery_fee={delivery_fee}
          />
        ))}
      </div>
    </Container>
  );
};
