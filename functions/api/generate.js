
export async function onRequest(context) {
  if (context.request.method !== "POST") {
    return Response.json(
      { message: "Gunakan metode POST." },
      { status: 405 }
    );
  }

  try {
    const apiKey = context.env.AGNES_API_KEY;

    if (!apiKey) {
      return Response.json(
        { status: "error", message: "API Key belum dipasang di Cloudflare." },
        { status: 500 }
      );
    }

    const data = await context.request.json();
    const prompt = String(data.prompt || "").trim();

    if (!prompt) {
      return Response.json(
        { status: "error", message: "Deskripsi video masih kosong." },
        { status: 400 }
      );
    }

    const allowedRatios = ["16:9", "9:16", "1:1"];
    const ratio = allowedRatios.includes(data.ratio)
      ? data.ratio
      : "16:9";

    const response = await fetch(
      "https://apihub.agnes-ai.com/v1/videos",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "agnes-video-2.5-flash",
          prompt,
          mode: "text",
          seconds: "5",
          size: "720P",
          aspect_ratio: ratio,
          n: 1
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return Response.json(
        {
          status: "error",
          message: result.error?.message ||
            result.message ||
            "Agnes AI gagal menerima permintaan."
        },
        { status: 502 }
      );
    }

    const jobId =
      result.video_id || result.id || result.task_id;

    if (!jobId) {
      return Response.json(
        {
          status: "error",
          message: "Agnes AI tidak memberikan ID pekerjaan."
        },
        { status: 502 }
      );
    }

    return Response.json({
      status: "queued",
      app: "Doctus AI",
      jobId,
      videoId: result.video_id || null,
      message: "Permintaan video berhasil dikirim ke Agnes AI."
    });

  } catch (error) {
    return Response.json(
      {
        status: "error",
        message: error.message || "Terjadi kesalahan."
      },
      { status: 500 }
    );
  }
}
