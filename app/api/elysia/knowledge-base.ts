import { Elysia } from "elysia";
import { z } from "zod";

import { db } from "@/src/prisma/db";

const knowledgeBaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

const idParams = z.object({ id: z.uuid() });
const nameSchema = z.string().min(1).regex(/\S/);
const descriptionSchema = z.string().nullable();
const errorSchema = z.object({ message: z.string() });
const notFound = { message: "Knowledge base not found." };

export const knowledgeBaseRoutes = new Elysia({
  name: "knowledge-base",
  prefix: "/knowledge-bases",
  tags: ["Knowledge bases"],
})
  .get("/", async ({ query }) => {
    return await db.orm.public.KnowledgeBase
      .orderBy([(knowledgeBase) => knowledgeBase.createdAt.desc(), (knowledgeBase) => knowledgeBase.id.asc()])
      .limit(query.limit)
      .offset(query.offset)
      .all();
  }, {
    query: z.object({
      limit: z.coerce.number().int().min(1).max(100).default(20),
      offset: z.coerce.number().int().min(0).default(0),
    }),
    response: { 200: z.array(knowledgeBaseSchema) },
    detail: { summary: "List knowledge bases" },
  })
  .get("/:id", async ({ params, status }) => {
    const knowledgeBase = await db.orm.public.KnowledgeBase
      .where({ id: params.id })
      .first();

    if (!knowledgeBase) return status(404, notFound);

    return knowledgeBase;
  }, {
    params: idParams,
    response: { 200: knowledgeBaseSchema, 404: errorSchema },
    detail: { summary: "Get a knowledge base" },
  })
  .post("/", async ({ body, status }) => {
    const knowledgeBase = await db.orm.public.KnowledgeBase.create({
      name: body.name.trim(),
      description: body.description ?? null,
    });

    return status(201, knowledgeBase);
  }, {
    body: z.strictObject({
      name: nameSchema,
      description: descriptionSchema.optional(),
    }),
    response: { 201: knowledgeBaseSchema },
    detail: { summary: "Create a knowledge base" },
  })
  .patch("/:id", async ({ params, body, status }) => {
    if (body.name === undefined && body.description === undefined) {
      return status(400, { message: "Provide a name or description to update." });
    }

    const knowledgeBase = await db.orm.public.KnowledgeBase
      .where({ id: params.id })
      .update({
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.description !== undefined ? { description: body.description } : {}),
      });

    if (!knowledgeBase) return status(404, notFound);

    return knowledgeBase;
  }, {
    params: idParams,
    body: z.strictObject({
      name: nameSchema.optional(),
      description: descriptionSchema.optional(),
    }),
    response: { 200: knowledgeBaseSchema, 400: errorSchema, 404: errorSchema },
    detail: { summary: "Update a knowledge base" },
  })
  .delete("/:id", async ({ params, status }) => {
    const knowledgeBase = await db.orm.public.KnowledgeBase
      .where({ id: params.id })
      .delete();

    if (!knowledgeBase) return status(404, notFound);

    return { id: knowledgeBase.id };
  }, {
    params: idParams,
    response: { 200: z.object({ id: z.string() }), 404: errorSchema },
    detail: {
      summary: "Delete a knowledge base",
      description: "Also deletes related records according to the contract's cascade rules.",
    },
  });
