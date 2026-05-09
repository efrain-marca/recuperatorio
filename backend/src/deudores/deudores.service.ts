import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeudoresEntity } from 'src/models/deudores/deudores.entity';
import { FormEntity } from 'src/models/form/form.entity';
import { GruposEntity } from 'src/models/grupos/grupos.entity';
import { In, Repository } from 'typeorm';
import { DeudoresDto } from './dto/deusores.dto';

@Injectable()
export class DeudoresService {
    constructor(
        @InjectRepository(DeudoresEntity) private deudoresRepository: Repository<DeudoresEntity>,
        @InjectRepository(GruposEntity) private gruposRepository: Repository<GruposEntity>,
        @InjectRepository(FormEntity) private participantesRepository: Repository<FormEntity>,
    ){

    }

    async create(dto: DeudoresDto)
    {
        const deudor = this.deudoresRepository.create(dto);
        return this.deudoresRepository.save(deudor);
    }

    async findAll(page: number = 1, limit: number = 10, search: string = '')
    {
        const queryBuilder = this.deudoresRepository.createQueryBuilder('deudores')
            .leftJoinAndSelect('deudores.participante', 'participante')
            .leftJoinAndSelect('deudores.grupo', 'grupo');

        if (search) {
            queryBuilder.where('participante.nombre LIKE :search OR participante.apellido LIKE :search', { search: `%${search}%` });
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

    async update(id: string, dto: DeudoresDto)
    {
        const deudor = await this.deudoresRepository.findOneBy({id});
        if(!deudor)
        {
            return null;
        }
        this.deudoresRepository.merge(deudor, dto);
        return this.deudoresRepository.save(deudor);
    }

    async delete(id: string)
    {
        const deudor = await this.deudoresRepository.findOneBy({id});
        if(!deudor)
        {
            return null;
        }
        return this.deudoresRepository.remove(deudor);
    }
}
