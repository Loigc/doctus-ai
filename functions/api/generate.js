export async function onRequest(context) {
  if (context.request.method !== "POST") {
    return Response.json(
      { message: "Gunakan metode POST untuk membuat video." },
      { status: 405 }
    );
  }

  try {
    const data = await context.request.json();

    return Response.json({
      status: "ok",
      app: "Doctus AI",
      message: "Permintaan pembuatan video berhasil diterima.",
      request: {
        title: data.title || "Video tanpa judul",
        duration: data.duration || 1,
        style: data.style || "3D"
      },
      note: "Provider AI video belum dihubungkan."
    });
  } catch {
    return Response.json(
      { status: "error", message: "Data permintaan tidak valid." },
      { status: 400 }
    );
  }
}
