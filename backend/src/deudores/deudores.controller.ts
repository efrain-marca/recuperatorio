import { Controller, Delete, Get, Post, Put, Query, Body, Param } from '@nestjs/common';
import { DeudoresService } from './deudores.service';
import { DeudoresDto } from './dto/deusores.dto';

@Controller('deudores')
export class DeudoresController {
    constructor(private deudoresService: DeudoresService) {}

    @Post()
    async create(@Body() dto: DeudoresDto)
    {
        return this.deudoresService.create(dto);
    }

    @Get()
    async findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('search') search: string = ''
    )
    {
        return this.deudoresService.findAll(page, limit, search);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: DeudoresDto)
    {
        return this.deudoresService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string)
    {
        return this.deudoresService.delete(id);
    }

}

