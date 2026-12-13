import prisma from '../utils/prismaClient.js';
import {idOf,fail,categoryData} from '../middlewares/validator.js';
const model=prisma.category;
const include={items:true};
export async function list(req,res,next) {try {res.json(await model.findMany({include,orderBy:{id:'asc'}}));}catch(e){next(e);}}
export async function detail(req,res,next) {try {const data=await model.findUnique({where:{id:idOf(req.params.id)},include});if(!data) fail(404,'Data not found');res.json(data);}catch(e){next(e);}}
export async function create(req,res,next) {try {res.status(201).json(await model.create({data:categoryData(req.body),include}));}catch(e){next(e);}}
export async function update(req,res,next) {try {res.json(await model.update({where:{id:idOf(req.params.id)},data:categoryData(req.body),include}));}catch(e){next(e);}}
export async function remove(req,res,next) {try {await model.delete({where:{id:idOf(req.params.id)}});res.status(204).end();}catch(e){next(e);}}
