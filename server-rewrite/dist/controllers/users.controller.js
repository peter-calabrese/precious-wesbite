export class UserController {
    userService;
    constructor(userService) {
        this.userService = userService;
    }
    helloWorld(_, res, __) {
        const hello = this.userService.helloWorld();
        res.status(200).json({ test: hello });
    }
}
//# sourceMappingURL=users.controller.js.map