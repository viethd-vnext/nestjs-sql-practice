import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
     const req = context.switchToHttp().getRequest();
        if (!req.user || req.user.role !== 'user' || req.user.role !== 'admin' || req.user.role !== 'lead-guide' || req.user.role !== 'guide') {
          throw new ForbiddenException('Unauthorized. Need to log in to get access to these features');
        }
        return true;
  }
}
