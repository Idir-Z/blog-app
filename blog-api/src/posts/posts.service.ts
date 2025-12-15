import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';
import { NotFoundException } from '@nestjs/common';
import { PostDto } from './dto/post.dto';


@Injectable()
export class PostsService {
    constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) { }

    async create(data): Promise<Post> {
        return await this.postModel.create(data);
    }


    async findAll(): Promise<PostDto[]> {
        const posts = await this.postModel
            .find()
            .populate('authorId', 'username')
            .lean()
            .exec();
        
        // Map to DTO
        return posts.map(post => { 
            console.log(post);
        
        return {
            _id: post._id.toString(),
            title: post.title,
            content: post.content,
            createdAt: post.createdAt,
            tags: post.tags,
            comments: post.comments,
            author: {
                _id: (post.authorId as any)?._id.toString(),
                username: (post.authorId as any)?.username,
            },
        }
    });
    }

    async findOne(id: string): Promise<Post> {
        const post = await this.postModel.findById(id).exec();
        if (!post) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        return post
    }

    async update(id: string, data): Promise<Post> {
        console.log("received update data: ",data);
        
        const updated = await this.postModel.findByIdAndUpdate(id, data, { new: true });
        if (!updated) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        return updated
    }

    async remove(id: string): Promise<any> {
        return this.postModel.findByIdAndDelete(id);
    }

    async addComment(id: string, comment) {
        return this.postModel.findByIdAndUpdate(
            id,
            { $push: { comments: comment } },
            { new: true }
        );
    }

    async findByAuthor(id: string) {
        return this.postModel.find({ authorId: id });
    }
}
