import z from "zod";

// ✅ Zod Schema for Validation
export const signUpSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().min(1, "Email is required").email("Enter a valid email"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .refine((val) => /[A-Z]/.test(val), {
        message: "Password must contain at least one uppercase letter (A-Z)",
      })
      .refine((val) => /[0-9]/.test(val), {
        message: "Password must contain at least one number (0-9)",
      })
      .refine((val) => /[^A-Za-z0-9]/.test(val), {
        message:
          "Password must contain at least one special character (!@#$%^&* etc.)",
      }),
    confirmPassword: z.string().min(1, "Confirm password is required"),
    promo: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignUpFormData = z.infer<typeof signUpSchema>;

// ✅ Define Zod schema
export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .refine((val) => /[A-Z]/.test(val), {
      message: "Password must contain at least one uppercase letter (A-Z)",
    })
    .refine((val) => /[0-9]/.test(val), {
      message: "Password must contain at least one number (0-9)",
    })
    .refine((val) => /[^A-Za-z0-9]/.test(val), {
      message:
        "Password must contain at least one special character (!@#$%^&* etc.)",
    }),
});

// Auto-generate TypeScript types
export type LoginFormType = z.infer<typeof loginSchema>;
