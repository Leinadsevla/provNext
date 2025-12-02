import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import Breadcrumb from '@/components/Breadcrumb';
import { products } from '@/data/products';
import { categories } from '@/data/categories';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(p => p.category === params.slug);

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Produtos', href: '/produtos' },
          { label: category.name }
        ]}
      />

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h2>
        <p className="text-gray-600">{category.description}</p>
      </div>

      {categoryProducts.length > 0 ? (
        <>
          <div className="mb-6">
            <p className="text-gray-600">
              {categoryProducts.length} produto{categoryProducts.length !== 1 ? 's' : ''} nesta categoria
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            Nenhum produto encontrado nesta categoria.
          </p>
        </div>
      )}
    </>
  );
}

