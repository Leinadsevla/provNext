import { Suspense } from 'react';
import ProdutosContent from './ProdutosContent';

function Loading() {
  return (
    <div className="text-center py-12">
      <p className="text-gray-600">Carregando produtos...</p>
    </div>
  );
}

export default function ProdutosPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ProdutosContent />
    </Suspense>
  );
}

