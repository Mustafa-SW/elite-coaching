// Lets visitors add the site to their phone or desktop like an app.
export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "Elite Coaching",
    short_name: "Elite Coaching",
    description: "Live classes for Class 9 and 10",
    start_url: "/",
    display: "standalone",
    background_color: "#100A2B",
    theme_color: "#100A2B",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
