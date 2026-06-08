import 'server-only';
import { prisma } from '@/lib/db';

export interface CommentNode {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  parentId: string | null;
  author: { id: string; name: string; avatar: string | null };
  replies: CommentNode[];
}

/**
 * Returns the full comment thread for a post as a nested tree, ordered oldest
 * first at every level.
 */
export async function getCommentThread(postId: string): Promise<CommentNode[]> {
  const rows = await prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: 'asc' },
    include: { user: { select: { id: true, name: true, avatar: true } } },
  });

  const nodes = new Map<string, CommentNode>();
  for (const r of rows) {
    nodes.set(r.id, {
      id: r.id,
      content: r.content,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      parentId: r.parentId,
      author: r.user,
      replies: [],
    });
  }

  const roots: CommentNode[] = [];
  for (const node of nodes.values()) {
    if (node.parentId && nodes.has(node.parentId)) {
      nodes.get(node.parentId)!.replies.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

export function countComments(nodes: CommentNode[]): number {
  return nodes.reduce((sum, n) => sum + 1 + countComments(n.replies), 0);
}
