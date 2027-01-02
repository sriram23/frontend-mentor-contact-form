import { z } from "zod"

export const contactFormSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(1, "This field is required"),

    lastName: z
        .string()
        .trim()
        .min(1, "This field is required"),

    email: z
        .string()
        .trim()
        .min(1, "This field is required")
        .email("Please enter a valid email address"),

    queryType: z
        .enum(["general-enquiry", "support-request"], {
            error: "Please select a query type"
        }),

    message: z
        .string()
        .trim()
        .min(1, "This field is required"),

    consent: z
        .boolean()
        .refine((value) => value, {
            message: "To submit this form, please consent to being contacted"
        })
})

export type ContactFormValues = z.infer<typeof contactFormSchema>;