import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from 'src/prisma/services/prisma.service';
import { userDto } from '../dtos/users.dto';
import { UsersService } from './users.service';

const mockPrismaService = {
  cLIENTE: {
    create: jest.fn(),
    findUnique: jest.fn(),
    findFirst: jest.fn(),
  },
};

describe('UsersService', () => {
  let service: UsersService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('deve criar um cliente com senha criptografada', async () => {
    const dto: userDto = {
      NOME: 'Paciente Teste',
      EMAIL: 'teste@gmail.com',
      PASSWORD_HASH: 'senha123',
    };

    mockPrismaService.cLIENTE.findFirst.mockResolvedValue(null);

    mockPrismaService.cLIENTE.create.mockResolvedValue({
      ID: 3,
      NOME: dto.NOME,
      EMAIL: dto.EMAIL,
    });

    const expectedResult = {
      ID: 3,
      NOME: dto.NOME,
      EMAIL: dto.EMAIL,
    };

    const result = await service.createUser(dto);

    expect(result).toEqual(expectedResult);

    expect(prisma.cLIENTE.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          NOME: dto.NOME,
          EMAIL: dto.EMAIL,
          PASSWORD_HASH: expect.not.stringMatching(dto.PASSWORD_HASH),
        }),
      }),
    );
  });
});
