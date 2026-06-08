import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth/current-user';
import { prisma } from '@/lib/db';
import { EditPostForm } from './edit-post-form';

export const metadata: Metadata = { title: 'Edit post' };

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: { id },
    select: { id: true, content: true, type: true, images: true, authorId: true },
  });
  if (!post) notFound();
  // Only the author may edit content (moderators remove, they don't rewrite).
  if (post.authorId !== user.id) redirect(`/posts/${id}`);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Edit post</h1>
      <EditPostForm
        postId={post.id}
        defaultContent={post.content}
        defaultType={post.type}
        defaultImage={post.images[0] ?? ''}
      />
    </div>
  );
}
