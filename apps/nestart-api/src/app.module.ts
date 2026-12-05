import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { AppResolver } from './app.resolver.js';
import { ComponentsModule } from './components/components.module';
import { DatabaseModule } from './database/database.module';
import { MemberResolver } from './components/member/member.resolver';


@Module({// decoratorlar
	imports: [
		ConfigModule.forRoot(),  //.env file is loaded automatically 
		GraphQLModule.forRoot({  //rest api mas graphql api yasaladi
			driver: ApolloDriver, 
			playground: true,
			uploads: false,
			autoSchemaFile: true, 
		}),
		ComponentsModule,
		DatabaseModule,
	],
	controllers: [AppController], //aslida kerak emas faqat test uchun qoldirildi
	providers: [AppService, AppResolver, MemberResolver], // aslida kerak emas faqat test uchun qoldirildi
})
export class AppModule {}