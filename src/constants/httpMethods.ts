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

export async function PostData(url:string,data:any){
    var response;
    await axios.post(url,data)
    .then(res=>{
        if(res.status==200){
            response=res.data
        }
    })
    .catch(error=>{
        if(error.response){
            response={error:error.response,status:error.status}
        }
    })
    return response;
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