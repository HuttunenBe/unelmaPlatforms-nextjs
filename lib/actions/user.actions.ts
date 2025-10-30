"use server";

import { signIn } from "next-auth/react";
import { signUpFormSchema } from "../schemas/user.schema";
import { formatError } from "../utils";

export async function signUserUp(prevState: unknown, formData: FormData) {
  try {
    const user = signUpFormSchema.parse({
      name: formData.get("name"),
      username: formData.get("username"),
      email: formData.get("email"),
      country: formData.get("country"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local/register`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: user.username,
          email: user.email,
          password: user.password,
          name: user.name,
          country: user.country,
        }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data?.error?.message || "Registration failed",
      };
    }

    // await signIn("credentials", {
    //   identifier: user.email,
    //   password: user.password,
    //   redirect: false,
    // });

    return { success: true, message: "User registered successfully" };
  } catch (error) {

    return { success: false, message: formatError(error) };
  }
}
