export function fail(status,message) { const e = new Error(message); e.status=status; throw e; }
export function idOf(value) { const id=Number(value); if (!Number.isSafeInteger(id)||id<1||id>2147483647) fail(400,'Invalid ID'); return id; }
export function itemData(body) {
  const {name,quantity,status,location,email,categoryId}=body || {};
  if (![name,location,email].every(v=>typeof v==='string'&&v.trim()&&v.length<=191)) fail(400,'Complete all text fields (maximum 191 characters).');
  if (!Number.isInteger(quantity)||quantity<1||quantity>2147483647) fail(400,'Invalid quantity');
  if (!['Lost','Found'].includes(status)) fail(400,'Invalid status');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400,'Invalid email');
  return {name:name.trim(),quantity,status,location:location.trim(),email:email.trim(),categoryId:idOf(categoryId)};
}
export function categoryData(body) { const name=body?.name; if(typeof name!=='string'||!name.trim()||name.length>191) fail(400,'Invalid category name'); return {name:name.trim()}; }
