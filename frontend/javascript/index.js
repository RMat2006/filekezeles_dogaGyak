const getMethod = async (url)=>{
    try{
        const response = await fetch(url)
        if(!response.ok){
            throw new Error('GET hiba!');
        }
        return await response.json();
    }catch(error){
        throw new Error('GET hiba!');
    }
}

const postMethod = async (url,content)=>{
    try{
        const response = await fetch(url,{
            methodÍ:'POST',
            headers: {"Content-Type":"application/json"},
            body:JSON.stringify(content)
        })
        if(!response.ok){
            throw new Error('POST hiba!');
        }
    }catch(error){
        throw new Error('POST hiba!');
    }
}