import { Body, Controller, Post } from '@nestjs/common';
import { SupportService } from './support.service.js';

@Controller('support')
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Post('chat')
  async chat(@Body('message') message: string) {
    return this.supportService.chat(message);
  }
}
