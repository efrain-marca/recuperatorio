import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RondasEntity } from 'src/models/rondas/rondas.entity';
import { In, Repository } from 'typeorm';
import { RondasDto } from './dto/rondas.dto';

@Injectable()
export class RondasService {

    constructor(
        @InjectRepository(RondasEntity) private rondasRepository: Repository<RondasEntity>,             
    ) {}

    async create(dto: RondasDto)
    {
        const ronda = this.rondasRepository.create(dto);
        return this.rondasRepository.save(ronda);
    }

    async findAll(page: number = 1, limit: number = 10, search: string = '')
    {
        const queryBuilder = this.rondasRepository.createQueryBuilder('rondas')
            .leftJoinAndSelect('rondas.participante', 'participante');

        if (search) {
            queryBuilder.where('rondas.ronda LIKE :search OR participante.nombre LIKE :search OR participante.apellido LIKE :search', { search: `%${search}%` });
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

    async update(id: string, dto: RondasDto)
    {
        const ronda = await this.rondasRepository.findOneBy({id});
        if(!ronda)
        {
            return null;
        }
        this.rondasRepository.merge(ronda, dto);
        return this.rondasRepository.save(ronda);
    }

    async delete(id: string)
    {
        const ronda = await this.rondasRepository.findOneBy({id});
        if(!ronda)
        {
            return null;
        }
        return this.rondasRepository.remove(ronda);
    }   
}
