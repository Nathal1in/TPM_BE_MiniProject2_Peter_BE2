import prisma from "../src/utils/prismaClient.js";

async function main() {
    const categories = [
        "Electronics",
        "Stationery",
        "Accessories",
        "Bags",
        "Others"
    ];

    const items = [
        ["Phone", "Charger", "Earphones", "Mouse"],
        ["Pen", "Notebook", "Pencil Case", "Calculator"],
        ["Watch", "Umbrella", "Glasses", "Cap"],
        ["Backpack", "Tote Bag", "Laptop Bag", "Pouch"],
        ["Water Bottle", "Student Card", "Keys", "Lunch Box"]
    ];

    let count = 0;

    for (let i = 0; i < categories.length; i++) {
        const category = await prisma.category.upsert({
            where: { name: categories[i] },
            update: {},
            create: { name: categories[i] }
        });

        for (let j = 0; j < items[i].length; j++) {
            count++;

            let status = "Lost";

            if (count % 2 === 0) {
                status = "Found";
            }

            const email = "demo" + count + "@example.com";

            const existing = await prisma.item.findFirst({
                where: { email: email }
            });

            if (!existing) {
                await prisma.item.create({
                    data: {
                        name: items[i][j],
                        quantity: 1,
                        status: status,
                        location: "Campus",
                        email: email,
                        categoryId: category.id
                    }
                });
            }
        }
    }

    console.log("Seeding completed!");
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());