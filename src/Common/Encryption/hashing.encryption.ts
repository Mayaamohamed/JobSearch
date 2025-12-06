import {compareSync,hashSync} from 'bcrypt'

export const generateHash=(plainText:string,saltRounds:number=10):string=>
{
    return hashSync(plainText,saltRounds)

}

export const compareHash=(plainText:string,hash:string):boolean=>{
    return compareSync(plainText,hash)
}