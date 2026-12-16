
"use client";

import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mgayybqw");

  if (state.succeeded) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6">
        <h2 className="text-xl font-bold text-green-800">
          Message Sent Successfully!
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-green-700">
          Thank you for reaching out. I appreciate your message
          and will get back to you as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >
      <input
        type="hidden"
        name="_subject"
        value="New Portfolio Contact Message"
      />

      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-zinc-700"
        >
          Your Name
        </label>

        <input
          id="name"
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="Enter your name"
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-zinc-700"
        >
          Email Address
        </label>

        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <ValidationError
          field="email"
          errors={state.errors}
          className="mt-2 text-sm text-red-600"
        />
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="mb-2 block text-sm font-medium text-zinc-700"
        >
          Subject
        </label>

        <input
          id="subject"
          type="text"
          name="subject"
          required
          placeholder="What would you like to discuss?"
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-zinc-700"
        >
          Message
        </label>

        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Write your message here..."
          className="w-full resize-y rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <ValidationError
          field="message"
          errors={state.errors}
          className="mt-2 text-sm text-red-600"
        />
      </div>

      {/* Submission error */}
      {state.errors && (
        <p role="alert" className="text-sm text-red-600">
          There was a problem submitting your message.
          Please check the fields and try again.
        </p>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={state.submitting}
        className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-fit"
      >
        {state.submitting ? "Sending..." : "Send Message →"}
      </button>
    </form>
  );
}
