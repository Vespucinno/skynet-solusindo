const ENDPOINT = 'https://api.web3forms.com/submit'
const TIMEOUT_MS = 20_000

export type AuditRequest = {
  name: string
  company: string
  email: string
  phone: string
  service: string
  message: string
}

export type SendResult = { ok: true } | { ok: false; message: string }

function getAccessKey() {
  return (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ?? ''
}

export async function sendAuditRequest(data: AuditRequest): Promise<SendResult> {
  const accessKey = getAccessKey()

  if (!accessKey) {
    console.warn(
      '[web3forms] Missing VITE_WEB3FORMS_ACCESS_KEY. Add it to .env.local and restart the dev server.',
    )
    return {
      ok: false,
      message: 'The form isn’t connected yet.',
    }
  }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New network audit request — ${data.company}`,
        from_name: 'Skynet Solusindo website',
        replyto: data.email,
        name: data.name,
        company: data.company,
        email: data.email,
        phone: data.phone.trim() || 'Not provided',
        service: data.service,
        message: data.message,
        audit_source: 'Landing page · Free network audit',
        botcheck: false,
      }),
    })

    const payload = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null

    if (!response.ok || payload?.success !== true) {
      return {
        ok: false,
        message:
          payload?.message?.trim() ||
          'The form service rejected the request. Please try again.',
      }
    }

    return { ok: true }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        ok: false,
        message: 'The request took too long. Please try again.',
      }
    }

    console.error('[web3forms] Request failed', error)
    return {
      ok: false,
      message: 'We couldn’t reach the form service. Please try again.',
    }
  } finally {
    window.clearTimeout(timeout)
  }
}
