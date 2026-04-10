import axios from "axios";

export function GetData(url:string){
    axios.get(url)
    .then(res=>{
        if(res.data)
            return res.data;
    })
    .catch(error=>{
        if(error.response){
            return error.response,error.status;
        }
    })
}

export function PostData(url:string,data:any){
    axios.post(url,data)
    .then(res=>{
        if(res.data){
            return res.data
        }
    })
    .catch(error=>{
        if(error.response){
            return error.response,error.status;
        }
    })
}

export function PutData(url:string,data:any){
    axios.put(url,data)
    .then(res=>{
        if(res.data){
            return res.data;
        }
    })
    .catch(err=>{
        if(err.response){
            return err.response,err.status
        }
    })
}