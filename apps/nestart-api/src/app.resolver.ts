  import { Query, Resolver } from '@nestjs/graphql';

@Resolver() //decorator  graphql uchun 
export class AppResolver {
	@Query(() => String)
	public sayHello(): string {
		return 'GraphQL API Server';
	}
}