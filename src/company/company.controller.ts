import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { CompanyService } from './company.service';
import { Auth, AuthUser } from 'src/Common/Decorators';
import { UserType } from 'src/DB/Models';
import { SystemRoles } from 'src/Common/constants';
import { Types } from 'mongoose';


@Controller('company')
export class CompanyController {
    constructor(private readonly companyService:CompanyService){}
    @Post('add_company')
    async addCompany(@Body() body:object,){
        return await this.companyService.addCompany(body)
    }
@Patch(':id/approve')
@Auth([SystemRoles.ADMIN])
approve(@Param('id') id: Types.ObjectId, @AuthUser() user:Partial<UserType>) {
  return this.companyService.approveCompany(id, user);
}
@Patch(':id/updateCompany')
updateCompany(@Param('id') id:Types.ObjectId,@Body() body:Object,@AuthUser() user:{ _id: Types.ObjectId }){
    return this.companyService.updateCompany(id,body,user)
}
@Delete(':id')
softDelete(@Param('id') id:Types.ObjectId, @AuthUser() user:Partial<UserType>) {
  return this.companyService.deleteCompany(id, user);
}
@Get('getCompany')
getCompany(@Param('id') id:Types.ObjectId){
    return this.companyService.getCompany(id);
}
@Get('getCompany')
getCompanyName(@Param('companyname') companyname:string){
    return this.companyService.searchForCompanyName(companyname);
}

}
