
import { applyDecorators, createParamDecorator, ExecutionContext, SetMetadata, UseGuards } from "@nestjs/common";
import { AuthGuard, RolesGuard } from "../Guards";



export const AuthUser=createParamDecorator(
    (data,cxt:ExecutionContext)=>{
        const req=cxt.switchToHttp().getRequest()
        return req.loggedInUser.user
    }
)
export const Roles=(roles:string[])=> SetMetadata('roles',roles)

export function Auth(roles:string[]){
    return applyDecorators(
        UseGuards(AuthGuard,RolesGuard),
        Roles(roles)
    )
}