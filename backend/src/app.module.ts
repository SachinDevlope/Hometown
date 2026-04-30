import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '@modules/auth/auth.module';
import { UsersModule } from '@modules/users/users.module';
import { PostsModule } from '@modules/posts/posts.module';
import { CommunitiesModule } from '@modules/communities/communities.module';
import { EventsModule } from '@modules/events/events.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/hometown-hub'),
    AuthModule,
    UsersModule,
    PostsModule,
    CommunitiesModule,
    EventsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
