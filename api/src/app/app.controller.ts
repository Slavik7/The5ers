import { Controller, Get } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Controller()
export class AppController {
  constructor(@InjectConnection() private readonly conn: Connection) {}

  @Get('health')
  health() {
    return {
      ok: true,
      db: this.conn.readyState === 1 ? 'connected' : 'not-connected',
      ts: Date.now(),
    };
  }
}
