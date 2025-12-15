import { Injectable, Inject } from '@nestjs/common';
import { Driver } from 'neo4j-driver';

@Injectable()
export class GraphService {
  constructor(@Inject('NEO4J') private readonly driver: Driver) {}

  private run(query: string, params: any = {}) {
    const session = this.driver.session();
    return session.run(query, params).finally(() => session.close());
  }

  createUserNode(userId: string) {
    return this.run(`MERGE (:User {id: $userId})`, { userId });
  }

  follow(follower: string, target: string) {
    return this.run(
      `
      MATCH (u:User {id: $follower}), (t:User {id: $target})
      MERGE (u)-[:FOLLOWS]->(t)
      `,
      { follower, target },
    );
  }

  unfollow(follower: string, target: string) {
    return this.run(
      `
      MATCH (u:User {id: $follower})-[r:FOLLOWS]->(t:User {id: $target})
      DELETE r
      `,
      { follower, target },
    );
  }

  likePost(userId: string, postId: string) {
    return this.run(
      `
      MATCH (u:User {id: $userId}), (p:Post {id: $postId})
      MERGE (u)-[:LIKES]->(p)
      `,
      { userId, postId },
    );
  }

  unlikePost(userId: string, postId: string) {
    return this.run(
      `
      MATCH (u:User {id: $userId})-[r:LIKES]->(p:Post {id: $postId})
      DELETE r
      `,
      { userId, postId },
    );
  }
}
