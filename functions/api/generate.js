
export async function onRequest(context) {
  const apiKey = context.env.AGNES_API_KEY;

  if (!apiKey) {
    return Response.json({
      status: "error",
      message: "AGNES_API_KEY belum dipasang."
    }, { status: 500 });
  }

  if (context.request.method !== "POST") {
    return Response.json({
      status: "error",
      message: "Gunakan metode POST."
    }, { status: 405 });
  }

  try {
    const data = await context.request.json();
    const prompt = String(data.prompt || "").trim();

    if (!prompt) {
      return Response.json({
        status: "error",
        message: "Deskripsi video kosong."
      }, { status: 400 });
    }

    const ratios = ["16:9", "9:16", "1:1"];
    const ratio = ratios.includes(data.ratio)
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

    const raw = await response.text();
    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      throw new Error(
        "Respons Agnes AI bukan JSON: " + raw.slice(0, 500)
      );
    }

    if (!response.ok) {
      return Response.json({
        status: "error",
        message: result.message ||
          result.error?.message ||
          JSON.stringify(result)
      }, { status: 502 });
    }

    const videoId = result.video_id || result.id;

    if (!videoId) {
      return Response.json({
        status: "error",
        message: "Agnes AI tidak memberikan video ID.",
        detail: JSON.stringify(result)
      }, { status: 502 });
    }

    return Response.json({
      status: "queued",
      jobId: videoId,
      videoId,
      model: "agnes-video-2.5-flash",
      message: "Permintaan video diterima."
    });

  } catch (error) {
    return Response.json({
      status: "error",
      message: String(error.message || error)
    }, { status: 500 });
  }
}
