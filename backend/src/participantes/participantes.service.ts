import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FormEntity } from 'src/models/form/form.entity';
import { Repository } from 'typeorm';
import { ParticipantesDto } from './dto/participantes.dto';

@Injectable()
export class ParticipantesService {
    constructor(
        @InjectRepository(FormEntity) private formRepository: Repository<FormEntity>,
    ) {}

    async create(dto: ParticipantesDto) {
        const participante = this.formRepository.create(dto);
        if (dto.userId) {
            participante.user = { id: dto.userId } as any;
        }
        return this.formRepository.save(participante);
    }

    async findAll(page: number = 1, limit: number = 10, search: string = ''){
        const queryBuilder = this.formRepository.createQueryBuilder('form')
            .leftJoinAndSelect('form.user', 'user');

        if (search) {
            queryBuilder.where('form.nombre LIKE :search OR form.apellido LIKE :search OR form.email LIKE :search', { search: `%${search}%` });
        }

        const [data, total] = await queryBuilder
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();

        const lastPage = Math.ceil(total / limit);

        return {
            data,
            total,
            page,
            limit,
            lastPage
        };
    }

    async update(id: string, dto: ParticipantesDto) {
        const participante = await this.formRepository.findOneBy({ id });
        if (!participante) {
            return null;
        }
        this.formRepository.merge(participante, dto);
        if (dto.userId) {
            participante.user = { id: dto.userId } as any;
        }
        return this.formRepository.save(participante);
    }

    async delete(id: string) {
        const participante = await this.formRepository.findOneBy({ id });
        if (!participante) {
            return null;
        }
        return this.formRepository.remove(participante);
    }
}
