import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { MeRes } from '@the5ers/shared-types';
export const AuthUser = createParamDecorator((_, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user as MeRes;
});
