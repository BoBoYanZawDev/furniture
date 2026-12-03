import ProductCard from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
// import { products } from "@/data/products";
import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Icons } from "@/components/icons";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import Rating from "@/components/products/Rating";
// import AddToFavourite from "@/components/products/AddToFavourite";
import AddToFavourite from "@/components/products/TanstackOptimistic";
import AddToCartForm from "@/components/products/AddToCartForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSuspenseQuery } from "@tanstack/react-query";
import { oneProductQuery, productsQuery } from "@/api/query";
import type { Product } from "@/types";
import { getImageUrl } from "@/lib/imageUrl";

function ProductDetail() {
  const { productId } = useLoaderData();
  const navigate = useNavigate();
  // const post = posts.find((post) => post.id == postId);

  const { data: productData } = useSuspenseQuery(
    oneProductQuery(Number(productId)),
  );
  const { data: productsData } = useSuspenseQuery(
    productsQuery("?limit=4&notContainProduct=" + productId),
  );
  const product: Product = productData.product;
  const moreProduct = productsData.products;

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true }),
  );
  return (
    <div className="container mx-auto">
      <Button onClick={() => navigate(-1)} variant="outline" className="mt-8">
        <Icons.arrowLeft /> All Products
        {/* <Link to="/products">
          <Icons.arrowLeft /> All Products
        </Link> */}
      </Button>
      <section className="my-6 flex flex-col gap-8 md:flex-row md:gap-16">
        <Carousel plugins={[plugin.current]} className="w-full md:w-1/2">
          <CarouselContent>
            {product?.images.map((image) => (
              <CarouselItem key={image.id}>
                <div className="p-1">
                  <img
                    src={getImageUrl(image.path)}
                    alt={product.name}
                    className="size-full rounded-md object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <Separator className="mt-4 md:hidden" />
        <div className="flex w-full flex-col gap-4 md:w-1/2">
          <div className="space-y-2">
            <h2 className="line-clamp-1 text-2xl font-bold">{product?.name}</h2>
            <p className="text-muted-foreground text-base">
              {formatPrice(Number(product?.price))}
            </p>
          </div>
          <Separator className="my-1.5" />
          <p className="text-muted-foreground text-base">
            {product?.inventory && product?.inventory > 0
              ? product?.inventory + " in stock"
              : "Out Of Stock"}
          </p>
          <div className="flex items-center justify-between">
            <Rating rating={Number(product?.rating)} />
            <AddToFavourite
              productId={String(productId)}
              rating={Number(product?.rating)}
              isFavourite={product?.isFavourite}
            />
          </div>
          <AddToCartForm canBuy={product?.status === "ACTIVE"} />
          <Separator className="my-5" />

          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="description"
          >
            <AccordionItem value="description" className="border-none">
              <AccordionTrigger>Description</AccordionTrigger>
              <AccordionContent>
                {product?.description ??
                  "No description is avaliable for this product."}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
      <section className="space-y-6 overflow-hidden">
        <h2 className="line-clamp-1 text-2xl font-bold">
          More Products From Furniture Shop
        </h2>

        <ScrollArea className="pb-8">
          <div className="flex gap-4">
            {moreProduct.map((product: Product) => (
              <ProductCard
                product={product}
                key={product.id}
                className="min-w-[260px]"
              />
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </section>
    </div>
  );
}

export default ProductDetail;
