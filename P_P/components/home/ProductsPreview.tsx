import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/site";

export default function ProductsPreview() {
  const featured = products.slice(0, 3);
  
  return (
    <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
      <div className="max-w-container">
        <div className="text-center mb-10 md:mb-14">
          <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">OUR PRODUCTS</span>
          <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2">
            Premium Indian Spices & Agricultural Products
          </h2>
          <p className="text-[#666] mt-3 max-w-[600px] mx-auto">
            We offer a diverse range of products for international markets, focusing on quality and buyer specifications.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((product) => (
            <div key={product.id} className="lift bg-white border border-[#E8E8E8] rounded-[8px] overflow-hidden">
              <div className="relative h-[200px]">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  sizes="(min-width:768px) 33vw, 100vw" 
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-poppins font-bold text-[20px] text-[#1A1A1A] mb-2">{product.name}</h3>
                <p className="text-[14px] text-[#666] leading-[1.6] mb-4">{product.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.forms.slice(0, 3).map((form) => (
                    <span key={form} className="text-[11px] bg-[#C9A227]/10 text-[#8B7355] px-2 py-1 rounded">
                      {form}
                    </span>
                  ))}
                  {product.forms.length > 3 && (
                    <span className="text-[11px] bg-[#1E3A5F]/10 text-[#1E3A5F] px-2 py-1 rounded">
                      +{product.forms.length - 3} more
                    </span>
                  )}
                </div>
                <Link href={`/products#${product.id}`} className="text-[#C9A227] font-poppins font-semibold text-[13px] hover:underline">
                  View Details <i className="fa-solid fa-arrow-right ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Link href="/products" className="inline-flex items-center px-8 h-[50px] bg-[#1E3A5F] hover:bg-[#162c49] text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all">
            View All Products <i className="fa-solid fa-arrow-right ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
