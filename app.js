import {getItems,getCategories,findItem,addItem,updateItem,deleteItem} from './data/state.js';
import {validate} from './utils/helpers.js';
import {renderItems} from './ui/render.js';
const form=document.querySelector('#reportForm');
const save=document.querySelector('#save');
const cancel=document.querySelector('#cancel');
const error=document.querySelector('#error');
const message=document.querySelector('#message');
const title=document.querySelector('#formTitle');
let editing=null,busy=false;
function reset(){form.reset();editing=null;title.textContent='Report an Item';save.textContent='Add Item';cancel.hidden=true;}
async function run(task){if(busy)return;busy=true;save.disabled=true;error.textContent='';message.textContent='Loading...';try{await task();}catch(e){error.textContent=e.message;message.textContent='';}finally{busy=false;save.disabled=false;}}
async function refresh(){renderItems(await getItems(),edit,remove);}
function edit(id){run(async()=>{const item=await findItem(id);editing=id;for(const key of ['name','quantity','status','location','email','categoryId'])form.elements.namedItem(key).value=item[key];title.textContent='Edit Item';save.textContent='Save Changes';cancel.hidden=false;message.textContent='';});}
function remove(id){if(busy||!confirm('Delete this item?'))return;run(async()=>{await deleteItem(id);if(editing===id)reset();await refresh();message.textContent='Item deleted.';});}
form.addEventListener('submit',event=>{event.preventDefault();run(async()=>{const data=Object.fromEntries(new FormData(form));data.quantity=Number(data.quantity);data.categoryId=Number(data.categoryId);validate(data);if(editing===null)await addItem(data);else await updateItem(editing,data);reset();await refresh();message.textContent='Item saved successfully.';});});
cancel.onclick=()=>{if(!busy)reset();};
run(async()=>{const categories=await getCategories();const select=form.elements.namedItem('categoryId');for(const category of categories){const option=document.createElement('option');option.value=category.id;option.textContent=category.name;select.append(option);}await refresh();message.textContent='';});
