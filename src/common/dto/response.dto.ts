import { ApiProperty } from '@nestjs/swagger';

export class ResponseDto<T> {
  @ApiProperty()
  statusCode: number;

  @ApiProperty({ example: '2025-08-09T10:00:00.000Z' })
  timestamp: string;

  @ApiProperty()
  path: string;

  @ApiProperty()
  data: T;

  @ApiProperty()
  message: string;

  constructor(data: T, path: string, statusCode = 200, message = 'OK') {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.path = path;
    this.timestamp = new Date().toISOString();
  }
}
