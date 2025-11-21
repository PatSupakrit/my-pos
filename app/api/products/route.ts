import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const where: any = {};

    // Filter by category
    if (category && category !== "All") {
      const categoryData = await prisma.category.findUnique({
        where: { name: category },
      });
      if (categoryData) {
        where.categoryId = categoryData.id;
      }
    }

    // Filter by search term
    if (search) {
      where.name = {
        contains: search,
        // mode: "insensitive", // MySQL is usually case-insensitive by default, and this can cause issues in some configs
      };
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, price, image, categoryId } = body;

    const product = await prisma.product.create({
      data: {
        name,
        price,
        image,
        categoryId,
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
