import { InjectRepository } from '@nestjs/typeorm';
import { DatabaseService } from './../../db/database.service';
import { Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
    // constructor(private readonly db:DatabaseService){}
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ){}
    getUsers(): Promise<User[]> {
        return this.userRepository.find();
    }

    getUserById(id: number) : Promise<User | null> {
        return this.userRepository.findOneBy({id});
    }

    createUser(user: Partial<User>): Promise<User> {
        const newUser = this.userRepository.create(user);
        newUser.createdAt = new Date();

        return this.userRepository.save(newUser);
    }

    async updateUser(id: number, user: Partial<User>): Promise<User | null> {
        user.updatedAt = new Date();
        await this.userRepository.update(id, user);
        return this.getUserById(id);
    }


    async deleteUser(id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ id });
        if(!user) {
            throw new Error('User not found');
        }
        await this.userRepository.delete(id);
        return user;
    }
}
