import { Mutation, Resolver, Query, Args } from '@nestjs/graphql';
import { MemberService } from './member.service.js';
import { InternalServerErrorException, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input.js';
import { Member } from '../../libs/dto/member/member.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import { ObjectId } from 'bson';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {} 
    //dependency injection :NestJS MemberService obyektini avtomatik yaratib beradi.


	@Mutation(() => Member)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
			console.log('Mutation signup');
			return this.memberService.signup(input);
		
	}

	@Mutation(() => Member)
	public async login(@Args('input') input: LoginInput): Promise<Member> {
			console.log('Mutation login');
			return this.memberService.login(input);
		
	}
 //Authentication
 @UseGuards(AuthGuard)
	@Mutation(() => String)
	public async updateMember(@AuthMember('_id') memberId:ObjectId): Promise<string> {
		console.log('Mutation updateMember');
		console.log(typeof memberId);
		return this.memberService.updateMember();
	}

	 @UseGuards(AuthGuard)
	@Mutation(() => String)
	public async checkAuth(@AuthMember('memberNick') memberNick:string): Promise<string> {
		console.log('Mutation checkAuth');
		console.log('memberNick:', memberNick);
		return `hi ${memberNick}, you are authenticated!`;
	}

	@Query(() => String)
	public async getMember(): Promise<string> {
		console.log('Query getMember');
		return this.memberService.getMember();
	}

	//ADMIN

	//Authorization

	@Mutation(() => String)
	public async getAllMembersByAdmin(): Promise<string> {
		console.log('Mutation getAllMembersByAdmin');
		return " "
	}

	//Authorization: ADMIN
	@Mutation(() => String)
	public async updateMemberByAdmin(): Promise<string> {
		console.log('Mutation updateMemberByAdmin');
		return "this.memberService.updateMemberByAdmin();"
	}

}


