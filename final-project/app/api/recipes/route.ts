import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { z } from "zod"

const createRecipeSchema = z.object({
  name: z.string().min(1),
  ingredients: z.string().min(1),
  instructions: z.string().min(1),
  cookingTime: z.number().min(1, "Cooking time must be at least 1 minute").optional().nullable(),
  servings: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable().or(z.literal("")),
})

const updateRecipeSchema = z.object({
  name: z.string().min(1).optional(),
  ingredients: z.string().min(1).optional(),
  instructions: z.string().optional().nullable(),
  cookingTime: z.number().min(1, "Cooking time must be at least 1 minute").optional().nullable(),
  servings: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable().or(z.literal("")),
})

// GET all recipes for authenticated user or all public recipes
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const showAll = searchParams.get("all") === "true"

    const recipes = await prisma.recipe.findMany({
      where: showAll ? {} : {
        userId: session.user.id,
      },
      include: showAll ? {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      } : undefined,
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ recipes })
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// POST create new recipe
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { name, ingredients, instructions, cookingTime, servings, imageUrl } = createRecipeSchema.parse(body)

    const recipe = await prisma.recipe.create({
      data: {
        name,
        ingredients,
        instructions,
        cookingTime,
        servings: servings || null,
        imageUrl: imageUrl || null,
        userId: session.user.id,
      },
    })

    return NextResponse.json({ recipe }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
