import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/services/prisma.service';
import { userDto } from '../dtos/users.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser(dto: userDto): Promise<any> {
    const existsingUser = await this.prismaService.cLIENTE.findFirst({
      where: {
        EMAIL: dto.EMAIL,
      },
    });

    if (existsingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    const saltOrRounds = 10;
    const hash = await bcrypt.hash(dto.PASSWORD_HASH, saltOrRounds);

    const newUser = await this.prismaService.cLIENTE.create({
      data: {
        NOME: dto.NOME,
        EMAIL: dto.EMAIL,
        PASSWORD_HASH: hash,
      },
      select: {
        ID: true,
        NOME: true,
        EMAIL: true,
      },
    });

    return newUser;
  }
}
