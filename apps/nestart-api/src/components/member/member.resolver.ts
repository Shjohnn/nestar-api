import { Mutation, Resolver, Query, Args } from '@nestjs/graphql';
import { MemberService } from './member.service.js';
import { InternalServerErrorException, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { LoginInput, MemberInput,AgentsInquiry,MembersInquiry } from '../../libs/dto/member/member.input.js';
import { Member,Members } from '../../libs/dto/member/member.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import { MemberType } from '../../libs/enums/member.enum.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { MemberUpdate } from '../../libs/dto/member/member.update.js';
import type { ObjectId } from 'mongoose';
import { shapeIntoMongoObjectId } from '../../libs/config.js';
import { WithoutGuard } from '../auth/guards/without.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {} 
    //dependency injection :NestJS MemberService obyektini avtomatik yaratib beradi.


	@Mutation(() => Member)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
			console.log('Mutation signup');
			return await this.memberService.signup(input);
		
	}

	@Mutation(() => Member)
	public async login(@Args('input') input: LoginInput): Promise<Member> {
			console.log('Mutation login');
			return await this.memberService.login(input);
		
	}

		 @UseGuards(AuthGuard)
	@Mutation(() => String)
	public async checkAuth(@AuthMember('memberNick') memberNick:string): Promise<string> {
		console.log('Mutation checkAuth');
		console.log('memberNick:', memberNick);
		return await `hi ${memberNick}, you are authenticated!`;
	}

	@Roles(MemberType.AGENT,MemberType.ADMIN)
	@UseGuards(AuthGuard)
	@Mutation(() => String)
	public async checkAuthRoles(@AuthMember() authMember:Member): Promise<string> {
		console.log('Mutation checkAuth');
		console.log('checkAuthRoles authMember:', authMember);
		return await `hi ${authMember.memberNick}, you are ${authMember.memberType}!`;
	}


 //Authentication
	@UseGuards(AuthGuard)
	@Mutation(() => Member)
	public async updateMember(
	@Args('input') input: MemberUpdate,
	@AuthMember('_id') memberId: ObjectId,
	): Promise<Member> {
	console.log('Mutation: updateMember');
	delete input._id;
	return await this.memberService.updateMember(memberId, input);
	}


	@UseGuards(WithoutGuard)
	@Query(() => Member)
	public async getMember(@Args('memberId') input: string, @AuthMember('_id') memberId: ObjectId): Promise<Member> {
	console.log('Query: getMember');
	console.log('memberId:', memberId);
	const targetId = shapeIntoMongoObjectId(input);
	return await this.memberService.getMember(memberId, targetId);
	}

		@UseGuards(WithoutGuard)
	@Query(() => Members)
	public async getAgents(
		@Args('input') input: AgentsInquiry,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<Members> {
		console.log('Query getAgents');
		return await this.memberService.getAgents(memberId, input);
	}
	//ADMIN

	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Query(() => Members)
	public async getAllMembersByAdmin(@Args('input') input: MembersInquiry): Promise<Members> {
		console.log('Query getAllMembersByAdmin');
		return await this.memberService.getAllMembersByAdmin(input);
	}

	//Authorization: ADMIN
	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Mutation(() => Member)
	public async updateMemberByAdmin(@Args('input') input: MemberUpdate): Promise<Member> {
		console.log('Mutation updateMemberByAdmin');
		return await this.memberService.updateMemberByAdmin(input);
	}

}


