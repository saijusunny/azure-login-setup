import { z } from "zod";

const RegisterSchema = z.object({
  name: z.string().min(3, "Name must have at least 3 characters"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req) {
  const formData = await req.formData();
  const data = Object.fromEntries(formData);

  const result = RegisterSchema.safeParse(data);

  if (!result.success) {
    return Response.json({ errors: result.error.flatten().fieldErrors }, { status: 400 });
  }

  return Response.json({ success: true, message: "Registration successful!" });
}
