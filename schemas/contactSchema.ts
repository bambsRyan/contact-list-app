import { z } from "zod";

export const ContactSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().nullable(),
  birthday: z
    .string()
    .nullable()
    .refine(
      (val) => {
        if (!val) return true;
        const match = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!match) return false;

        const [_, yearStr, monthStr, dayStr] = match;
        const year = parseInt(yearStr, 10);
        const month = parseInt(monthStr, 10);
        const day = parseInt(dayStr, 10);
        if (month < 1 || month > 12) return false;

        const daysInMonth = [
          31,
          (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 29 : 28,
          31,
          30,
          31,
          30,
          31,
          31,
          30,
          31,
          30,
          31,
        ];
        if (day < 1 || day > daysInMonth[month - 1]) return false;

        return true;
      },
      { message: "Birthday must be a valid date (YYYY-MM-DD)" }
    ),
  age: z.number().nullable(),
  gender: z.enum(["Male", "Female"]).nullable(),
});

export type Contact = z.infer<typeof ContactSchema>;
