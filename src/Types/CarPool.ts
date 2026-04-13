import type React from "react"

export interface IUserDetails{
    firstName:string,
    lastName:string,
    email:string,
    password:string,
    mobile_number:string,
    address:string
}

export interface ILoginType{
    email:string,
    password:string
}

export interface IVehicleDetails{
    name:string,
    number:string,
    boarding:string,
    dropping:string,
    seatsFilled:number,
    date?:Date|null
}

export interface ISignup{
    firstName:RegExp,
    lastName:RegExp,
    email:RegExp,
    password:RegExp,
    mobile_number:RegExp,
    address:RegExp
}

export interface ILoginContext{
    isLogin:boolean,
    setIsLogin:React.Dispatch<React.SetStateAction<boolean>>,
    user:string | undefined,
    setUser:React.Dispatch<React.SetStateAction<string| undefined>>
}

export interface IModalsProps{
    children:React.ReactElement
}

export interface IBookRide{
    boarding:string,
    dropping:string
}

export interface ILoginError{
    email:boolean,
    password:boolean
}

export interface ISignupError{
     firstName:boolean,
        lastName:boolean,
        email:boolean,
        password:boolean,
        mobile_number: boolean,
        address: boolean
}

export interface ISearchRides{
    boarding:RegExp,
    dropping:RegExp
}

export interface ISearchError{
    boarding:boolean,
    dropping:boolean
}

export interface IVehicleRegistration{
    name:RegExp
    number:RegExp,
    boarding:RegExp,
    dropping:RegExp,
    seatsFilled:RegExp,
    date?:RegExp
}

export interface IVehicleRegisterError{
    name:boolean,
    number:boolean,
    boarding:boolean,
    dropping:boolean,
    seatsFilled:boolean,
    date?:boolean
}