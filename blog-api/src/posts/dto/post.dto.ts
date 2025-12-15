import { IsNotEmpty, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

// DTO for comments inside a post
export class CommentDto {
  @IsNotEmpty()
  userId: string;

  @IsNotEmpty()
  username: string;

  @IsNotEmpty()
  text: string;

  @IsOptional()
  createdAt?: Date;
}

// DTO for author info
export class AuthorDto {
  @IsNotEmpty()
  _id: string;

  @IsNotEmpty()
  username: string;
}

// Main Post DTO
export class PostDto {
  @IsNotEmpty()
  _id: string;

  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  content: string;

  @IsNotEmpty()
  createdAt: Date;

  @IsNotEmpty()
  author: AuthorDto;

  @IsOptional()
  @IsArray()
  tags?: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CommentDto)
  comments?: CommentDto[];
}
