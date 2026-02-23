export async function POST(req: Request) {
  try {
    const body = await req.json();
    const url = body?.url;
    const platform = body?.platform;

    if (!url || !platform) {
      return Response.json({
        success: false,
        message: "Data tidak lengkap",
      });
    }

    // ================= TIKTOK =================
    if (platform === "tiktok") {
      const apiUrl = `https://tikwm.com/api/?url=${encodeURIComponent(url)}`;
      const response = await fetch(apiUrl);
      const result = await response.json();

      if (result?.data?.play) {
        return Response.json({
          success: true,
          downloadUrl: result.data.play,
        });
      }

      return Response.json({
        success: false,
        message: "Gagal mengambil video TikTok",
      });
    }

    // ================= FACEBOOK =================
    if (platform === "facebook") {
      const response = await fetch(
        "https://fdown1.p.rapidapi.com/download",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host": "fdown1.p.rapidapi.com",
            "x-rapidapi-key": process.env.RAPIDAPI_KEY || "",
          },
          body: JSON.stringify({ url }),
        }
      );

      const result = await response.json();

      if (result?.status === "success") {
        const hd = result?.data?.download?.hd?.url;
        const sd = result?.data?.download?.sd?.url;

        return Response.json({
          success: true,
          downloadUrl: hd || sd,
        });
      }

      return Response.json({
        success: false,
        message: "Gagal mengambil video Facebook",
      });
    }

    // ================= INSTAGRAM =================
    if (platform === "instagram") {
      const response = await fetch(
        `https://instagram-downloader-download-instagram-stories-videos4.p.rapidapi.com/convert?url=${encodeURIComponent(
          url
        )}`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-host":
              "instagram-downloader-download-instagram-stories-videos4.p.rapidapi.com",
            "x-rapidapi-key": process.env.RAPIDAPI_KEY || "",
          },
        }
      );

      const result = await response.json();
      console.log("IG RESULT:", result);

      // 🔥 SESUAI RESPONSE KAMU (result.media)
      if (result?.media && Array.isArray(result.media) && result.media.length > 0) {
        const mediaUrl = result.media[0]?.url;

        return Response.json({
          success: true,
          downloadUrl: mediaUrl,
        });
      }

      return Response.json({
        success: false,
        message: "Gagal mengambil media Instagram",
      });
    }

    return Response.json({
      success: false,
      message: "Platform tidak dikenali",
    });

  } catch (error) {
    console.error("SERVER ERROR:", error);
    return Response.json({
      success: false,
      message: "Terjadi kesalahan server",
    });
  }
}