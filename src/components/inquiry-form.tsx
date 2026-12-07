"use client";

export function InquiryForm({ email }: { email: string }) {
  function compose(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project inquiry: ${data.get("service")}`;
    const body = `Name: ${data.get("name")}\nBusiness: ${data.get("business")}\n\n${data.get("details")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form
      className="inquiry-form"
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onSubmit={compose}
    >
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Business
        <input name="business" autoComplete="organization" />
      </label>
      <label>
        What do you need?
        <select name="service">
          <option>Business application</option>
          <option>Integration or automation</option>
          <option>Business website</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label>
        Describe the problem
        <textarea name="details" rows={5} required />
      </label>
      <button className="button button-primary" type="submit">
        Open email draft
      </button>
      <p>
        This opens your email app with the details filled in. Nothing is sent or
        stored by this website. You can also write to{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </form>
  );
}
