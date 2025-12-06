import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";


@Injectable()
export class RolesGuard implements CanActivate{
    constructor(private reflector:Reflector){}
    canActivate(context:ExecutionContext){
        const role=context.switchToHttp().getRequest().user.role
        const allowRoles=this.reflector.get('roles',context.getHandler())
        if(allowRoles.includes(role)){
            return true;
        }
        throw new UnauthorizedException('you are not authorizaed');
    }
}