import bcrypt from "bcrypt";
export class AuthService {
    async login(password) {
        console.log(password);
        return await bcrypt.compare(password, process.env.APP_PASSWORD_HASH);
    }
}
//# sourceMappingURL=auth.service.js.map