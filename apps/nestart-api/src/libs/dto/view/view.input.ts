import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, Length } from 'class-validator';
import type { ObjectId } from 'mongoose';
import { ViewGroup } from '../../enums/view.enum.js';

@InputType()
export class ViewInput {
    @IsNotEmpty()
    @Field(() => String)
    memberId: ObjectId;

    @IsNotEmpty()
    @Field(() => String)
    viewRefId: ObjectId;

    @IsNotEmpty()
    @Field(() => String)
    viewGroup: ViewGroup;


}

