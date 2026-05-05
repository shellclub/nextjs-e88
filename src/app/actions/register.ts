"use server";

import { hash } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร")
      .max(32)
      .regex(/^[a-zA-Z0-9_]+$/, "ใช้ได้เฉพาะ a-z, 0-9 และ _"),
    password: z.string().min(8, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร").max(128),
    confirm: z.string(),
    phone: z.string().trim().optional(),
    referralFrom: z.string().trim().optional(),
    acceptTerms: z.boolean(),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "รหัสผ่านไม่ตรงกัน",
  })
  .refine((d) => d.acceptTerms, {
    path: ["acceptTerms"],
    message: "กรุณายอมรับข้อกำหนดและนโยบายความเป็นส่วนตัว",
  });

export type RegisterState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function registerUser(
  _prev: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const parsed = schema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
    confirm: formData.get("confirm"),
    phone: (formData.get("phone") as string) || undefined,
    referralFrom: (formData.get("referralFrom") as string) || undefined,
    acceptTerms: formData.get("acceptTerms") === "on",
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      ok: false,
      message: "กรุณาตรวจสอบข้อมูล",
      fieldErrors: fieldErrors as Record<string, string[]>,
    };
  }

  const { username, password, phone, referralFrom } = parsed.data;

  const exists = await prisma.user.findUnique({ where: { username } });
  if (exists) {
    return { ok: false, message: "ชื่อผู้ใช้นี้ถูกใช้แล้ว" };
  }

  const passwordHash = await hash(password, 12);
  await prisma.user.create({
    data: {
      username,
      passwordHash,
      phone: phone || null,
      referralFrom: referralFrom || null,
    },
  });

  return { ok: true, message: "สมัครสมาชิกสำเร็จ — เข้าสู่ระบบได้เลย" };
}
