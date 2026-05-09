import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PagosEntity } from 'src/models/pagos/pagos.entity';
import { In, Repository } from 'typeorm';
import { PagosDto } from './dto/pagos.dto';

@Injectable()
export class PagosService {

    constructor(
        @InjectRepository(PagosEntity) private pagosRepository: Repository<PagosEntity>,
    ) {}

    async create(dto: PagosDto)
    {
        const pago = this.pagosRepository.create(dto);
        return this.pagosRepository.save(pago);
    }
    
    async findAll(page: number = 1, limit: number = 10, search: string = '') {
        const queryBuilder = this.pagosRepository.createQueryBuilder('pagos')
            .leftJoinAndSelect('pagos.participante', 'participante')
            .leftJoinAndSelect('pagos.grupo', 'grupo');

        if (search) {
            queryBuilder.where('pagos.monto LIKE :search OR participante.nombre LIKE :search OR grupo.nombre LIKE :search', { search: `%${search}%` });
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

    async update(id: string, dto: PagosDto)
    {
        const pago = await this.pagosRepository.findOneBy({id});
        if(!pago)
        {
            return null;
        }
        this.pagosRepository.merge(pago, dto);
        return this.pagosRepository.save(pago);
    }

    async delete(id: string)
    {
        const pago = await this.pagosRepository.findOneBy({id});
        if(!pago)
        {
            return null;
        }
        return this.pagosRepository.remove(pago);
    }
}
