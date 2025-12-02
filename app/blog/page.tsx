import PostCard from '@/components/PostCard';
import Breadcrumb from '@/components/Breadcrumb';
import { posts } from '@/data/posts';

export default function BlogPage() {
  // Ordenar posts por data (mais recentes primeiro)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Blog' }
        ]}
      />

      <div className="mb-6">
        <p className="text-gray-600">
          {sortedPosts.length} artigo{sortedPosts.length !== 1 ? 's' : ''} publicado{sortedPosts.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}

