import { Field, Int, ObjectType } from '@nestjs/graphql';
import type { ObjectId } from 'mongoose';
import { MemberAuthType, MemberStatus, MemberType } from '../../enums/member.enum.js';
import { V } from 'vitest/dist/chunks/reporters.nr4dxCkA.js';
import { ViewGroup } from '../../enums/view.enum.js';

@ObjectType()
export class View {
	@Field(() => String)
	_id: ObjectId;

	@Field(() => ViewGroup)
	viewGroup: ViewGroup;

	@Field(() => String)
	viewRefId: ObjectId;

	@Field(() => String)
	memberId: ObjectId;
	
  @Field(() => Date)
	createdAt: Date;

  @Field(() => Date)
	updatedAt?: Date;
	

}