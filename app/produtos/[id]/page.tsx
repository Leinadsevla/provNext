import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { products } from '@/data/products';
import { categories } from '@/data/categories';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const category = categories.find(c => c.slug === product.category);
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Produtos', href: '/produtos' },
          { label: product.name }
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Galeria de Imagens */}
        <div className="space-y-4">
          <div className="relative w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {product.images.slice(1).map((image, index) => (
                <div key={index} className="relative w-full h-24 bg-gray-200 rounded-lg overflow-hidden">
                  <Image
                    src={image}
                    alt={`${product.name} - Imagem ${index + 2}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 16vw"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Informações do Produto */}
        <div>
          <div className="mb-4">
            {category && (
              <Link
                href={`/categorias/${category.slug}`}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                {category.name}
              </Link>
            )}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <div className="mb-6">
            <span className="text-4xl font-bold text-blue-600">
              {formatPrice(product.price)}
            </span>
          </div>
          <div className="mb-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              {product.description}
            </p>
          </div>
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold text-gray-900">Disponibilidade:</span>
              {product.inStock ? (
                <span className="text-green-600 font-medium">Em estoque</span>
              ) : (
                <span className="text-red-600 font-medium">Esgotado</span>
              )}
            </div>
          </div>
          <div className="flex gap-4">
            <Link
              href="/produtos"
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              ← Voltar para Produtos
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

