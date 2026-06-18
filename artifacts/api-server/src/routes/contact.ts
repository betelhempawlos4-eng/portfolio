import { Router, type IRouter } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import {
  SubmitContactBody,
  ListContactMessagesResponseItem,
  ListContactMessagesResponse,
} from "@workspace/api-zod";
import { sendContactNotification } from "../mailer";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [msg] = await db
    .insert(contactMessagesTable)
    .values(parsed.data)
    .returning();

  req.log.info({ id: msg.id }, "Contact message saved");

  sendContactNotification({
    fromName: parsed.data.name,
    fromEmail: parsed.data.email,
    message: parsed.data.message,
  }).catch(() => {});

  res.status(201).json(ListContactMessagesResponseItem.parse(msg));
});

router.get("/contact", async (req, res): Promise<void> => {
  const messages = await db
    .select()
    .from(contactMessagesTable)
    .orderBy(desc(contactMessagesTable.createdAt));

  req.log.info({ count: messages.length }, "Fetched contact messages");
  res.json(ListContactMessagesResponse.parse(messages));
});

export default router;
