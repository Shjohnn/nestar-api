import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module.js';
import { PropertyModule } from './property/property.module.js';
import { AuthModule } from './auth/auth.module.js';
import { LikeModule } from './like/like.module.js';
import { ViewModule } from './view/view.module.js';
import { FollowModule } from './follow/follow.module.js';
import { BoardArticleModule } from './board-article/board-article.module.js';
import { CommentModule } from './comments/comments.module';

@Module({
	imports: [
		MemberModule,
		AuthModule,
		PropertyModule,
		BoardArticleModule,
		LikeModule,
		ViewModule,
		FollowModule,
		CommentModule,
	],
})
export class ComponentsModule {}