import { getCurrentUser } from "@/actions/getCurrentUser";
import { NextResponse } from "next/server";
import prisma from "@/libs/prismadb";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const currentUser = await getCurrentUser();

  if (!currentUser) return NextResponse.error();

  if (currentUser.role !== "ADMIN") {
    return NextResponse.error();
  }

  const orderWithProduct = await prisma.order.findFirst({
    where: { products: { some: { id } } },
  });

  if (orderWithProduct) {
    return NextResponse.error();
  }

  const product = await prisma.product.delete({
    where: {
      id,
    },
  });

  return NextResponse.json(product);
}
