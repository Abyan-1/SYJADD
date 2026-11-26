// Progressive enhancement for every <form data-form>: without JavaScript the
// form posts normally and the API redirects to /thank-you; with JavaScript we
// submit via fetch, show inline field errors and a success message in place.

type ApiResult = { ok: boolean; message?: string; errors?: Record<string, string>; reference?: string };

export function enhanceForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
    const ts = form.querySelector<HTMLInputElement>('input[name="_ts"]');
    if (ts) ts.value = String(Date.now());

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = form.querySelector<HTMLElement>('[data-status]');
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const buttonText = button?.innerHTML;

      clearErrors(form);
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (button) {
        button.disabled = true;
        button.textContent = 'Sending…';
      }

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { accept: 'application/json' },
          body: new FormData(form),
        });
        const data = (await res.json().catch(() => ({ ok: false }))) as ApiResult;

        if (data.ok) {
          form.reset();
          if (ts) ts.value = String(Date.now());
          showStatus(status, data.message ?? 'Thank you.', 'success');
          form.dispatchEvent(new CustomEvent('form:success', { detail: data }));
        } else if (data.errors) {
          showErrors(form, data.errors);
          showStatus(status, 'Please check the highlighted fields.', 'error');
        } else {
          showStatus(status, data.message ?? `Something went wrong (error ${res.status}). Please try again.`, 'error');
        }
      } catch {
        showStatus(status, 'We could not reach the server. Check your connection and try again.', 'error');
      } finally {
        if (button && buttonText) {
          button.disabled = false;
          button.innerHTML = buttonText;
        }
      }
    });
  });
}

function clearErrors(form: HTMLFormElement) {
  form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
  form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => {
    el.textContent = '';
    el.hidden = true;
  });
}

function showErrors(form: HTMLFormElement, errors: Record<string, string>) {
  let first: HTMLElement | null = null;
  for (const [name, msg] of Object.entries(errors)) {
    const field = form.querySelector<HTMLElement>(`[name="${name}"]`);
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      first ??= field;
    }
    if (slot) {
      slot.textContent = msg;
      slot.hidden = false;
    }
  }
  first?.focus();
}

function showStatus(el: HTMLElement | null, message: string, kind: 'success' | 'error') {
  if (!el) return;
  el.hidden = false;
  el.textContent = message;
  el.className =
    kind === 'success'
      ? 'rounded-md border border-forest-green/30 bg-sage-mist px-md py-sm text-body-md text-deep-canopy'
      : 'rounded-md border border-ember-red/40 bg-ember-red/5 px-md py-sm text-body-md text-ember-red';
  el.focus();
}
