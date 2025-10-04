import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { Button } from "~/components/ui/button";
import type { Route } from "./+types";
import { Form } from "react-router";

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let fullname = formData.get("fullname") as string;
  let email = formData.get("email") as string;
  let subject = formData.get("fullname") as string;
  let message = formData.get("message") as string;

  const errors: Record<string, string> = {};

  if (!fullname) errors.fullname = "Full Name is required";
  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errors.email = "Invalid email format.";
  }
  if (!subject) errors.subject = "Subject is required.";
  if (!message) errors.message = "Message is required.";

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const data = {
    fullname,
    email,
    subject,
    message,
  };

  return {
    message: "Form submitted successfully",
    data,
  };
}

export default function ContactPage({ actionData }: Route.ComponentProps) {
  const errors = actionData?.errors || {};

  return (
    <Form method="post" className="pt-28">
      <div className="flex flex-col gap-12 justify-center2 bg-mydark p-8 rounded-lg">
        <h2 className="font-bold text-3xl text-center">Contact Me !</h2>

        {actionData && (
          <div className="text-center px-4 bg-green-600 rounded-lg">
            {actionData.message}
          </div>
        )}

        <div className="form-field">
          <Label htmlFor="fullname">Full Name</Label>
          <Input id="fullname" name="fullname" />
          {errors.fullname && (
            <p className="text-red-400 text-sm">{errors.fullname}</p>
          )}
        </div>

        <div className="form-field">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" />
          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email}</p>
          )}
        </div>

        <div className="form-field">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" name="subject" />
          {errors.subject && (
            <p className="text-red-400 text-sm">{errors.subject}</p>
          )}
        </div>

        <div className="form-field">
          <Label htmlFor="message">Your message</Label>
          <Textarea
            id="message"
            className="focus:bg-accent/20"
            name="message"
          />
          {errors.message && (
            <p className="text-red-400 text-sm">{errors.message}</p>
          )}
        </div>

        <div className="form-field">
          <Button className="hover:cursor-pointer">Submit</Button>
        </div>
      </div>
    </Form>
  );
}
