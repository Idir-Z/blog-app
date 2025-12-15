import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Req } from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() req, @Body() body) {
    return this.postsService.create({...body,authorId: req.user.userId});
  }

  @Get()
  findAll() {
    return this.postsService.findAll();
  }
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMyPosts(@Req() req) {
    return this.postsService.findByAuthor(req.user.userId);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.postsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(id);
  }

  @Post(':id/comments')
  @UseGuards(JwtAuthGuard)
  addComment(@Req() req ,@Param('id') id, @Body() body) {
    return this.postsService.addComment(id, {...body, userId:req.user.userId,username:req.user.username});
  }
}
