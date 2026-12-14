
export async function onRequest(context) {
  return Response.json({
    status: "ok",
    app: "Doctus AI",
    message: "Backend berhasil berjalan!"
  });
}
