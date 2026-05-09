import { Controller, Delete, Get, Post, Put, Query, Body, Param } from '@nestjs/common';
import { GruposService } from './grupos.service';
import { GruposDto } from './dto/grupos.dto';

@Controller('grupos')
export class GruposController {
    constructor(private gruposService: GruposService) {}

    @Post()
    async create(@Body() dto: GruposDto)
    {
        return this.gruposService.create(dto);
    }

    @Get()
    async findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('search') search: string = ''
    )
    {
        return this.gruposService.findAll(page, limit, search);
    }

     @Put(':id')
    async update(@Param('id') id: string, @Body() dto: GruposDto)
    {
        return this.gruposService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string)
    {
        return this.gruposService.delete(id);
    }

    @Post(':id/participantes')
    async addParticipant(@Param('id') grupoId: string, @Body() data: { participanteId: string })
    {
        return this.gruposService.addParticipant(grupoId, data.participanteId);
    }
}
