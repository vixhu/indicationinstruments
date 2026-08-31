import { NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://indication-client-api.vichu.xyz";

function apiErrorMessage(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const record = data as Record<string, unknown>;
  if (typeof record.message === "string") return record.message;
  if (typeof record.detail === "string") return record.detail;
  if (Array.isArray(record.detail)) {
    const parts = record.detail
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object" && "msg" in item) {
          return String((item as { msg?: string }).msg || "");
        }
        return "";
      })
      .filter(Boolean);
    if (parts.length) return parts.join(" ");
  }
  return fallback;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const fullName = String(formData.get("full_name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const roleName = String(formData.get("role_name") || "").trim();
    const formIdRaw = formData.get("form_id");
    const resume = formData.get("resume");

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ message: "Full name is required." }, { status: 400 });
    }
    if (!email) {
      return NextResponse.json({ message: "Email is required." }, { status: 400 });
    }
    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json({ message: "Resume is required." }, { status: 400 });
    }
    if (resume.size > 5 * 1024 * 1024) {
      return NextResponse.json({ message: "Resume must be 5MB or smaller." }, { status: 400 });
    }

    const uploadBody = new FormData();
    uploadBody.append("file", resume);

    const uploadRes = await fetch(`${baseUrl}/form-submissions/career/upload`, {
      method: "POST",
      body: uploadBody,
    });
    const uploadData = await uploadRes.json().catch(() => ({}));
    if (!uploadRes.ok) {
      return NextResponse.json(
        { message: apiErrorMessage(uploadData, "Resume upload failed.") },
        { status: uploadRes.status }
      );
    }

    const attachmentUrl =
      uploadData?.url ||
      uploadData?.attachment_url ||
      uploadData?.data?.url ||
      uploadData?.file_url ||
      null;

    const formId = formIdRaw ? Number(formIdRaw) : null;

    const submitRes = await fetch(`${baseUrl}/form-submissions/career`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form_id: Number.isFinite(formId) ? formId : null,
        form_type: "career",
        role_name: roleName || null,
        full_name: fullName,
        email,
        phone: phone || null,
        location: location || null,
        attachment_url: attachmentUrl,
      }),
    });

    const submitData = await submitRes.json().catch(() => ({}));
    if (!submitRes.ok) {
      return NextResponse.json(
        { message: apiErrorMessage(submitData, "Application submission failed.") },
        { status: submitRes.status }
      );
    }

    return NextResponse.json({ ok: true, ...submitData });
  } catch (error) {
    console.error("Career apply proxy error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
