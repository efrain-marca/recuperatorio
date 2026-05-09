import { Controller, Delete, Get, Post, Put, Query, Body, Param } from '@nestjs/common';
import { RondasService } from './rondas.service';
import { RondasDto } from './dto/rondas.dto';

@Controller('rondas')
export class RondasController {
    constructor(private rondasService: RondasService) {}

    @Post()
    async create(@Body() dto: RondasDto)
    {
        return this.rondasService.create(dto);
    }

     @Get()
    async findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('search') search: string = ''
    )
    {
        return this.rondasService.findAll(page, limit, search);
    }

     @Put(':id')
    async update(@Param('id') id: string, @Body() dto: RondasDto)
    {
        return this.rondasService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string)
    {
        return this.rondasService.delete(id);
    }
}
