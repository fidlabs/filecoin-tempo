import { prettifyError, z, ZodType } from "zod";

export type NumericalString = `${"-" | ""}${number}`;

const numericalStringRegex = /^-?\d{1,}$/;

export const numericalStringSchema = z
  .custom<NumericalString>()
  .refine((input) => {
    return typeof input === "string" && numericalStringRegex.test(input);
  });

export function parseSchema<T>(
  input: unknown,
  schema: ZodType<T>,
  message = "Input does not match schema"
): T {
  const result = schema.safeParse(input);

  if (result.error) {
    if (process.env.NODE_ENV === "development") {
      console.warn(prettifyError(result.error));
    }

    throw new TypeError(message);
  }

  return result.data;
}

// common types
export const uint53 = z.number().int().nonnegative();
export const bigUint = z.coerce.bigint().nonnegative();
export const unitInterval = z.number().min(0).max(1);
export const percent = z.number().min(0).max(100);

// codecs
export const boolToString = z.codec(z.boolean(), z.string(), {
  decode: (value) => (value === true ? "true" : "false"),
  encode: (value) => z.stringbool().decode(value),
});
