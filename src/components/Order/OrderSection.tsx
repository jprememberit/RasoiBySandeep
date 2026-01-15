export default function OrderSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Demo only – connect to email / backend later
    const form = new FormData(e.currentTarget);
    console.log("ORDER:", Object.fromEntries(form.entries()));

    e.currentTarget.reset();
    alert("Thank you! Your order request has been sent ✅");
  };

  return (
    <section id="order" className="w-full">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          
          {/* LEFT: Text */}
          <div>
            <h2
              className="mb-4 text-4xl font-semibold text-white md:text-5xl"
              style={{ fontFamily: "Orbitron" }}
            >
              Order
            </h2>

            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              Place your order request below. Please include time, number of
              people, allergies, and any special requests in the message field.
            </p>

            <div className="mt-8 space-y-3 text-white/70">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white/70" />
                <span>Confirmation will be sent by phone or SMS.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white/70" />
                <span>Authentic Punjabi home cooking, made in small batches.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white/70" />
                <span>Please include address if you want delivery.</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="rounded-2xl border border-white/10 p-5 shadow-2xl backdrop-blur-md md:p-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full name">
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
                    placeholder="Your full name"
                  />
                </Field>

                <Field label="Phone number">
                  <input
                    name="phone"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
                    placeholder="+47 ..."
                  />
                </Field>
              </div>

              <Field label="Address">
                <input
                  name="address"
                  required
                  autoComplete="street-address"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
                  placeholder="Street, postal code, city"
                />
              </Field>

              <Field label="Order details / message">
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
                  placeholder="What would you like to order? Quantity, time, allergies, etc."
                />
              </Field>

              <button
                type="submit"
                className="w-full rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:bg-white/90 active:scale-[0.99]"
              >
                Send order request
              </button>

              <p className="text-center text-sm text-white/50">
                This is currently a demo form. Orders will be confirmed manually.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-white/70">
        {label}
      </span>
      {children}
    </label>
  );
}
