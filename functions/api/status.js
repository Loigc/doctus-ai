
export async function onRequest(context) {
  if (context.request.method !== "GET") {
    return Response.json({
      status: "error",
      message: "Gunakan metode GET."
    }, { status: 405 });
  }

  try {
    const apiKey = context.env.AGNES_API_KEY;
    const videoId = new URL(context.request.url)
      .searchParams.get("video_id");

    if (!apiKey || !videoId) {
      return Response.json({
        status: "error",
        message: "API Key atau video ID tidak tersedia."
      }, { status: 400 });
    }

    const model = "agnes-video-2.5-flash";

    const url = new URL(
      "https://apihub.agnes-ai.com/agnesapi"
    );

    url.searchParams.set("video_id", videoId);
    url.searchParams.set("model_name", model);

    const response = await fetch(url, {
      headers: {
        "Authorization": `Bearer ${apiKey}`
      }
    });

    const raw = await response.text();
    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      throw new Error(
        "Respons pemeriksaan bukan JSON: " + raw.slice(0, 500)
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

    return Response.json({
      status: result.status || "processing",
      progress: result.progress || 0,
      videoUrl: result.url ||
        result.video_url ||
        result.metadata?.url ||
        null,
      error: result.error || null
    });

  } catch (error) {
    return Response.json({
      status: "error",
      message: String(error.message || error)
    }, { status: 500 });
  }
}
