import { Controller, Delete, Get, Post, Put, Query, Body, Param } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { PagosDto } from './dto/pagos.dto';

@Controller('pagos')
export class PagosController {

    constructor(private pagosService: PagosService) {}

    @Post()
    async create(@Body() dto: PagosDto)
    {
        return this.pagosService.create(dto);
    }

    @Get()
    async findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('search') search: string = ''
    )
    {
        return this.pagosService.findAll(page, limit, search);
    }

     @Put(':id')
    async update(@Param('id') id: string, @Body() dto: PagosDto)
    {
        return this.pagosService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string)
    {
        return this.pagosService.delete(id);
    }   
}
