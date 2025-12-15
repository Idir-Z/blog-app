import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { PostsModule } from './posts/posts.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { GraphModule } from './graph/graph.module';
import { LikesController } from './likes/likes.controller';
import { FollowsController } from './follows/follows.controller';




@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/blogdb'),
    PostsModule,
    PostsModule,
    UsersModule,
    AuthModule,
    GraphModule,
  ],
  controllers: [AppController, LikesController, FollowsController],
  providers: [AppService],
})
export class AppModule {}
