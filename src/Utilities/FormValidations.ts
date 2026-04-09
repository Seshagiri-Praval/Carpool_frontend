import type { IRegexp } from "../types/CarPool";

export const FormDataPatterns:IRegexp={
    firstName:/^[A-Z,a-z ]{5,20}$/,
    lastName:/^[A-Z,a-z ]{5,20}$/,
    email:/^[A-Z,a-z]{5,25}[0-9]{0,5}\@[A-Z,a-z]{3,10}\.(com|in|org)/,
    password:/^[A-Z,a-z]{4,8}(\@|\.|\#|\$|\^|\&|\*|[0-9]){1,3}[A-Z,a-z,0-9]{3,5}/,
    mobile_number:/^(6-9)[0-9]{9}/,
    address:/[A-Z,a-z,0-9]{7,40}/
}

export function FormFieldValidation( data:string,type:string):boolean{
       var res=FormDataPatterns[type as keyof IRegexp].test(data) 
       return res;
}
  