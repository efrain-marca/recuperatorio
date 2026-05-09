import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { GruposEntity } from 'src/models/grupos/grupos.entity';
import { Repository } from 'typeorm';
import { GruposDto } from './dto/grupos.dto';

@Injectable()
export class GruposService {
    constructor(
        @InjectRepository(GruposEntity) private gruposRepository: Repository<GruposEntity>,
    ) {}

    async  create(dto: GruposDto){
        const grupo = this.gruposRepository.create(dto);
        return this.gruposRepository.save(grupo);
    }

    async findAll(page: number = 1, limit: number = 10, search: string = ''){
        const queryBuilder = this.gruposRepository.createQueryBuilder('grupos');

        if (search) {
            queryBuilder.where('grupos.nombre LIKE :search', { search: `%${search}%` });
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

    async update(id: string, dto: GruposDto)
    {
        const grupo = await this.gruposRepository.findOneBy({id});
        if(!grupo)
        {
            return null;
        }
        this.gruposRepository.merge(grupo, dto);
        return this.gruposRepository.save(grupo);
    }

    async delete(id: string)
    {
        const grupo = await this.gruposRepository.findOneBy({id});
        if(!grupo)
        {
            return null;
        }
        return this.gruposRepository.remove(grupo);
    }

    async addParticipant(grupoId: string, participanteId: string) {
        const grupo = await this.gruposRepository.findOneBy({ id: grupoId });
        if (!grupo) {
            return null;
        }
        // Incrementar contador de participantes
        grupo.cantidadParticipantes = (grupo.cantidadParticipantes || 0) + 1;
        return this.gruposRepository.save(grupo);
    }
}

