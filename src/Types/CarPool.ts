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
    date:Date|null
}

export interface IRegexp{
    firstName:RegExp,
    lastName:RegExp,
    email:RegExp,
    password:RegExp,
    mobile_number:RegExp,
    address:RegExp
}

export interface ILoginContext{
    isLogin:boolean,
    setIsLogin:React.Dispatch<React.SetStateAction<boolean>>
}

export interface IModalsProps{
    children:React.ReactElement
}

export interface IBookRide{
    boarding:string,
    dropping:string
}