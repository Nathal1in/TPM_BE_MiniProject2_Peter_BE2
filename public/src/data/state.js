async function request(path,method='GET',data) {
  const response=await fetch('/api/'+path,{method,headers:{'Content-Type':'application/json'},...(data?{body:JSON.stringify(data)}:{})});
  if(!response.ok) {const error=await response.json();throw new Error(error.message);}
  if(response.status!==204) return response.json();
}
export const getItems=()=>request('items');
export const getCategories=()=>request('categories');
export const findItem=id=>request('items/'+id);
export const addItem=data=>request('items','POST',data);
export const updateItem=(id,data)=>request('items/'+id,'PUT',data);
export const deleteItem=id=>request('items/'+id,'DELETE');
