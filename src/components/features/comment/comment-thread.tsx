import { CommentForm } from './comment-form';
import { CommentItem } from './comment-item';
import { countComments, type CommentNode } from '@/services/comment';

export function CommentThread({
  postId,
  comments,
  viewerId,
  canModerate,
}: {
  postId: string;
  comments: CommentNode[];
  viewerId: string;
  canModerate: boolean;
}) {
  const total = countComments(comments);

  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold">
        {total} {total === 1 ? 'comment' : 'comments'}
      </h2>

      <CommentForm postId={postId} />

      {comments.length > 0 && (
        <div className="space-y-4 pt-2">
          {comments.map((node) => (
            <CommentItem
              key={node.id}
              node={node}
              postId={postId}
              viewerId={viewerId}
              canModerate={canModerate}
            />
          ))}
        </div>
      )}
    </section>
  );
}
