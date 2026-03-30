import bcrypt from "bcrypt";

export class AuthService {
  async login(password: string) {
    return await bcrypt.compare(password, process.env.APP_PASSWORD_HASH!);
  }
}
