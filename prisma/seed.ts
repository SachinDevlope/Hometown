import { PrismaClient } from '../src/generated/prisma';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Password123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@hometownhub.dev' },
    update: {},
    create: {
      email: 'admin@hometownhub.dev',
      name: 'Platform Admin',
      password,
      city: 'Bangalore',
      role: 'ADMIN',
    },
  });

  const alice = await prisma.user.upsert({
    where: { email: 'alice@hometownhub.dev' },
    update: {},
    create: {
      email: 'alice@hometownhub.dev',
      name: 'Alice Kumar',
      password,
      city: 'Bangalore',
      hometown: 'Patna',
    },
  });

  const categories = ['Neighborhood', 'Local Business', 'Events', 'Safety', 'Culture'];
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name, slug: name.toLowerCase().replace(/\s+/g, '-') },
    });
  }
  const neighborhood = await prisma.category.findUnique({
    where: { name: 'Neighborhood' },
  });

  const seedCommunities = [
    {
      name: 'Indiranagar Neighborhood',
      slug: 'indiranagar-neighborhood',
      description:
        'Local community for Indiranagar residents. Share updates, events, and neighborhood news.',
      city: 'Bangalore',
    },
    {
      name: 'Whitefield Community',
      slug: 'whitefield-community',
      description:
        'Connect with residents of Whitefield. Local events, recommendations, and initiatives.',
      city: 'Bangalore',
    },
  ];

  for (const c of seedCommunities) {
    const community = await prisma.community.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        ...c,
        approvalStatus: 'APPROVED',
        memberCount: 2,
        creatorId: admin.id,
        categoryId: neighborhood?.id,
        memberships: {
          create: [
            { userId: admin.id, role: 'OWNER', status: 'APPROVED' },
            { userId: alice.id, role: 'MEMBER', status: 'APPROVED' },
          ],
        },
        rulesList: {
          create: [
            {
              title: 'Be respectful',
              description: 'Treat every neighbor with courtesy.',
              order: 0,
            },
            {
              title: 'Stay local',
              description: 'Keep posts relevant to this community.',
              order: 1,
            },
          ],
        },
      },
    });

    const existingPosts = await prisma.post.count({
      where: { communityId: community.id },
    });
    if (existingPosts === 0) {
      await prisma.post.create({
        data: {
          content: `Welcome to ${community.name}! Introduce yourself and share what's happening locally.`,
          type: 'ANNOUNCEMENT',
          authorId: admin.id,
          communityId: community.id,
          isPinned: true,
        },
      });
      await prisma.post.create({
        data: {
          content: 'Anyone up for a weekend cleanup drive? 🧹',
          authorId: alice.id,
          communityId: community.id,
        },
      });

      await prisma.event.create({
        data: {
          title: `${community.name} Meetup`,
          description: 'A casual get-together for community members.',
          location: `${community.city} Central Park`,
          startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          communityId: community.id,
          organizerId: admin.id,
          attendees: { create: { userId: admin.id } },
        },
      });
    }
  }

  console.log('Seeded:', { admin: admin.email, alice: alice.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
