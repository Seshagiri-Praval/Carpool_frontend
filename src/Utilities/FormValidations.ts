import { VehicleRegistration } from "../components/VehicleRegistration";
import type { ISignup,ISearchRides, IVehicleDetails, IVehicleRegistration } from "../types/CarPool";

export const FormDataPatterns:ISignup={
    firstName:/^[A-Z,a-z ]{3,20}$/,
    lastName:/^[A-Z,a-z ]{3,20}$/,
    email:/^[A-Z,a-z]{3,25}[0-9]{0,5}\@[A-Z,a-z]{3,10}\.(com|in|org)/,
    password:/^[A-Z,a-z]{4,8}(\@|\.|\#|\$|\^|\&|\*|[0-9]){1,3}[A-Z,a-z,0-9]{3,5}/,
    mobile_number:/^[6-9]{1}[0-9]{9}/,
    address:/[A-Z,a-z,0-9]{7,40}/
}

export function FormFieldValidation( data:string,type:string):boolean{
       var res=FormDataPatterns[type as keyof ISignup].test(data) 
       return !res;
}

export const SearchRides:ISearchRides={
    boarding:/[A-Z,a-z,0-9]{4,40}/,
    dropping:/[A-Z,a-z,0-9]{4,40}/
}
  
export function ValidateSearchRide(data:string,type:string):boolean{
    var res=SearchRides[type as keyof ISearchRides].test(data);
    return !res;
}

export const vehicleRegistration:IVehicleRegistration={
    name:/^[A-Z,a-z]{3,15}(\s|)[A-Z,a-z,0-9]{0,5}/,
    number:/^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/,
    boarding:/[A-Z,a-z,0-9]{3,40}/,
    dropping:/[A-Z,a-z,0-9]{3,40}/,
    seatsFilled:/[0-4]{1}$/ 
}

export function ValidateVehicleRegistrationData(data:string| number,type:string):boolean{
    var res=vehicleRegistration[type as keyof IVehicleRegistration]?.test(data as string)
    return !res;
}