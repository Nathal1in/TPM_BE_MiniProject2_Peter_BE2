import prisma from '../src/utils/prismaClient.js';
const groups = { Electronics: ['Phone','Charger','Earphones','Mouse'], Stationery: ['Pen','Notebook','Pencil Case','Calculator'], Accessories: ['Watch','Umbrella','Glasses','Cap'], Bags: ['Backpack','Tote Bag','Laptop Bag','Pouch'], Others: ['Water Bottle','Student Card','Keys','Lunch Box'] };
async function main() {
  let i = 0;
  for (const [name, names] of Object.entries(groups)) {
    const category = await prisma.category.upsert({where:{name},update:{},create:{name}});
    for (const item of names) {
      i++;
      const email = `demo${i}@example.com`;
      if (!await prisma.item.findFirst({where:{email}})) await prisma.item.create({data:{name:item,quantity:1,status:i%2?'Lost':'Found',location:['Library','Classroom','Lobby','Cafeteria'][i%4],email,categoryId:category.id}});
    }
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
