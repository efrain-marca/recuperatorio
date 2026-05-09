import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ParticipantesService } from './participantes.service';
import { ParticipantesDto } from './dto/participantes.dto';

@Controller('participantes')
export class ParticipantesController {
    constructor(private participantesService: ParticipantesService) {}

    @Post()
    async create(@Body() dto: ParticipantesDto) {
        return this.participantesService.create(dto);
    }

    @Get()
    async findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('search') search: string = ''
    )
    {
        return this.participantesService.findAll(page, limit, search);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: ParticipantesDto) {
        return this.participantesService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.participantesService.delete(id);
    }
}