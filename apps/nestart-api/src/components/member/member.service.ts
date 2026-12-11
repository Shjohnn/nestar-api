import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';
import { Member } from '../../libs/dto/member/member.js';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input.js';
import { MemberStatus } from '../../libs/enums/member.enum.js';
import { Message } from '../../libs/enums/common.enum.js';
import { AuthService } from '../auth/auth.service.js';
import { MemberUpdate } from '../../libs/dto/member/member.update.js';
import type { T } from '../../libs/types/common.js';
import { ViewService } from '../view/view.service.js';
import { aw, V } from 'vitest/dist/chunks/reporters.nr4dxCkA.js';
import { ViewGroup } from '../../libs/enums/view.enum.js';
import { a } from 'vitest/dist/chunks/suite.B2jumIFP.js';


@Injectable()
export class MemberService {
	constructor(@InjectModel('Member') private readonly memberModel: Model<Member>,
		private readonly authService: AuthService,
		private readonly viewService: ViewService
	) {}

	public async signup(input: MemberInput): Promise<Member> {
		input.memberPassword = await this.authService.hashPassword(input.memberPassword);

		try {
			const result = await this.memberModel.create(input);
			//TODO Authentication with token
			result.accessToken = await this.authService.createToken(result);
			console.log(result);
			return result;
		} catch (err) {
			console.log('Error, Service.model:', err);
			throw new BadRequestException(Message.USED_MEMBER_NICK_OR_PHONE);
		}
	}
public async login(input: LoginInput): Promise<Member> {
	const { memberNick, memberPassword } = input;
	const response = await this.memberModel
		.findOne({ memberNick: memberNick })
		.select('+memberPassword')
		.exec();

	if (!response || response.memberStatus === MemberStatus.DELETE) {
		throw new InternalServerErrorException(Message.NO_MEMBER_NICK);
	} else if (response.memberStatus === MemberStatus.BLOCK) {
		throw new InternalServerErrorException(Message.BLOCKED_USER);
	}

	if (!response.memberPassword) {
		throw new InternalServerErrorException(Message.WRONG_PASSWORD);
	}

	const isMatch = await this.authService.comparePassword(
		memberPassword,
		response.memberPassword
	);
	if (!isMatch) throw new InternalServerErrorException(Message.WRONG_PASSWORD);

	delete response.memberPassword;
	response.accessToken = await this.authService.createToken(response);
	return response;
}

	public async updateMember(memberId: ObjectId, input: MemberUpdate): Promise<Member> {
// 		if (input.memberPassword) {
//   input.memberPassword = await this.authService.hashPassword(input.memberPassword);
// }
	const result = await this.memberModel //type olib tashlandi
		.findOneAndUpdate(
		{
			_id: memberId,
			memberStatus: MemberStatus.ACTIVE,
		},
		input,
		{ new: true },
		)
		.exec();
	if (!result) throw new InternalServerErrorException(Message.UPLOAD_FAILED);

	result.accessToken = await this.authService.createToken(result);
	return result;
	}

	public async getMember(memberId: ObjectId, targetId: ObjectId): Promise<Member> {
	const search: T = {
		_id: targetId,
		memberStatus: {
		$in: [MemberStatus.ACTIVE, MemberStatus.BLOCK],
		},
	};
	const targetMember = await this.memberModel.findOne(search).lean().exec();
	if (!targetMember) throw new InternalServerErrorException(Message.NO_DATA_FOUND);
	if (memberId) {
  const viewInput = { memberId: memberId, viewRefId: targetId, viewGroup: ViewGroup.MEMBER };
  const newView = await this.viewService.recordView(viewInput);
  if (newView) {
    await this.memberModel
      .findOneAndUpdate(search, { $inc: { memberViews: 1 } }, { new: true })
      .exec();
    targetMember.memberViews++;
  }
}
	return targetMember;
	}

	public async updateMemberByAdmin(): Promise<string> {
		return 'updateMemberByAdmin executed';
	}

	public async getMemberByAdmin(): Promise<string> {
		return 'getMemberByAdmin executed';
	}
}