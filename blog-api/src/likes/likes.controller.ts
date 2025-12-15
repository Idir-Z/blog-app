import { Controller, Post, Param, UseGuards, Req } from '@nestjs/common';
import { GraphService } from '../graph/graph.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('posts')
export class LikesController {
  constructor(private readonly graphService: GraphService) {}

  @UseGuards(JwtAuthGuard)
  @Post(':id/like')
  async likePost(@Param('id') postId: string, @Req() req) {
    const userId = req.user.userId;
    await this.graphService.likePost(userId, postId);
    return { message: `Post ${postId} liked by ${userId}` };
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/unlike')
  async unlikePost(@Param('id') postId: string, @Req() req) {
    const userId = req.user.userId;
    await this.graphService.unlikePost(userId, postId);
    return { message: `Post ${postId} unliked by ${userId}` };
  }
}
