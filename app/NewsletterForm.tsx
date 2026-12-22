"use client";

import { FormEvent, useState } from "react";

// "Monthly letter" form in Lovemore's Kit account. The id is public, not a secret.
const kitFormId = process.env.NEXT_PUBLIC_KIT_FORM_ID ?? "10370866";

export function NewsletterForm() {
  const [showNotice, setShowNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (kitFormId) return;

    event.preventDefault();
    setShowNotice(true);
  }

  return (
    <form
      className="newsletter-form"
      action={
        kitFormId
          ? `https://app.kit.com/forms/${kitFormId}/subscriptions`
          : undefined
      }
      method="post"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor="email-address">
        Email address
      </label>
      <input
        id="email-address"
        name="email_address"
        type="email"
        autoComplete="email"
        placeholder="your@email.com"
        required
      />
      <button type="submit" className="button button-primary">
        Send me the article
      </button>
      <p className="newsletter-consent">
        You will get the article and a monthly letter from Lovemore Nyatsine.
        Your email is kept by Kit, an email service outside Zimbabwe, and used
        only for this. You can leave at any time, free of charge.{" "}
        <a href="/privacy">How your email is used</a>
      </p>
      <p role="status" className="newsletter-notice">
        {showNotice &&
          "This is a preview. The list is not connected yet, so nothing was sent or saved."}
      </p>
    </form>
  );
}
