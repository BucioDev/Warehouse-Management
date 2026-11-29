import { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";


export const getProducts = async (req:Request, res:Response): Promise<void> => {
    try {
        const search = req.query.search?.toString();
        const products = await prisma.products.findMany({
            where:{
                id:{
                    contains:search
                },
            },
        });

        res.json(products);

    } catch (err) {
        res.status(500).json({message:"Error retriving products"})
    }
}


export const createProduct = async (req: Request, res: Response):Promise<void> => {
    try{
        const {id, name, price, stock } = req.body;
        const product = await prisma.products.create({
            data:{
                id,
                name,
                price,
                stock,
            },
        });
        res.status(201).json(product);
        
    } catch (err) {
        res.status(500).json({message:"Error creating product"})
    }
}

export const updateProduct = async (req: Request, res: Response):Promise<void> => {
    console.log("Update function executed on backend");
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Request body:", req.body);
    try{
        const {id, name, price, stock } = req.body;
        const product = await prisma.products.update({
            where:{
                id
            },
            data:{
                name,
                price,
                stock
            }
        });
        res.status(201).json(product)

    }catch (err) {
        res.status(500).json({message:"Error updating product"})
        console.log(err);
    }
}