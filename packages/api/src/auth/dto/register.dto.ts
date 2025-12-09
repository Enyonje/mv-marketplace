export class RegisterDto {
  email: string;
  password: string;
  businessName?: string; // optional: if registering as vendor
}
