import { Controller, Post, Param, UseGuards, Get } from '@nestjs/common';
import { GraphService } from '../graph/graph.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Req } from '@nestjs/common';

@Controller('users')
export class FollowsController {
  constructor(private readonly graphService: GraphService) {}

    @Get('hey')
    @UseGuards(JwtAuthGuard)
    async hey() {
      console.log("heyy wollow");
        
        }
        
  @UseGuards(JwtAuthGuard)
  @Post(':id/follow')
  async follow(@Param('id') targetId: string, @Req() req) {
      console.log("heyy wollow");
      
    const userId = req.user.userId;
    await this.graphService.follow(userId, targetId);
    return { message: `User ${userId} now follows ${targetId}` };
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/unfollow')
  async unfollow(@Param('id') targetId: string, @Req() req) {
    const userId = req.user.userId;
    await this.graphService.unfollow(userId, targetId);
    return { message: `User ${userId} unfollowed ${targetId}` };
  }
}
