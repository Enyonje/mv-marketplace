import { Controller, Get, Req } from '@nestjs/common';
import { VendorsService } from './vendors.service';

@Controller('vendors')
export class VendorsController {
  constructor(private svc: VendorsService) {}

  @Get()
  list() {
    return this.svc.listVendors();
  }

  // example: GET /vendors/me?userId=<id>  (simple for demo)
  @Get('me')
  my(@Req() req) {
    const userId = req.query.userId;
    return this.svc.getMyVendor(userId);
  }
}
