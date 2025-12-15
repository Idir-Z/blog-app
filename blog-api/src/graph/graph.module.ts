import { Module } from '@nestjs/common';
import neo4j from 'neo4j-driver';
import { GraphService } from './graph.service';
import { FollowsController } from "../follows/follows.controller"
import {LikesController} from "../likes/likes.controller"


@Module({
  imports: [],
  
  controllers: [
    FollowsController,
    LikesController
  ],
  providers: [
    {
      provide: 'NEO4J',
      useFactory: () => {
        return neo4j.driver(
          'bolt://localhost:7687',
          neo4j.auth.basic('neo4j', 'password123')
        );
      }
    },
    GraphService,
  ],
  exports: [
    GraphService,
  ],
})
  
  
export class GraphModule {}
