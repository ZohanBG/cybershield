import { posts } from "@/data/posts";
import PostContent from "@/components/PostContent";

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PostContent slug={slug} />;
}
