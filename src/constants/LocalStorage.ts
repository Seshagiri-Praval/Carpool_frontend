
export function GetData(key:string):string|undefined{
    var user=JSON.parse(localStorage.getItem(key)!)||undefined;
    return user;
}

export function SetData(key:string,data:string){
    localStorage.setItem(key,JSON.stringify(data));
}

export function RemoveItem(key:string){
    localStorage.removeItem(key)
}