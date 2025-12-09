import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VendorsService {
  constructor(private prisma: PrismaService) {}

  async getMyVendor(userId: string) {
    return this.prisma.vendor.findUnique({
      where: { userId },
      include: { products: true },
    });
  }

  async listVendors() {
    return this.prisma.vendor.findMany();
  }
}
