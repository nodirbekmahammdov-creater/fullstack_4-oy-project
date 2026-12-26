function getPostImageUrl(image) {
  if (typeof image !== "string" || !image) {
    return "";
  }

  try {
    let url = new URL(image);
    let hostname = url.hostname.replace(/^www\./, "").toLowerCase();
    let isYouTube =
      hostname === "youtu.be" ||
      hostname === "youtube.com" ||
      hostname.endsWith(".youtube.com") ||
      hostname === "youtube-nocookie.com" ||
      hostname.endsWith(".youtube-nocookie.com");

    if (isYouTube) {
      let videoId =
        url.searchParams.get("v") ||
        (hostname === "youtu.be"
          ? url.pathname.split("/").filter(Boolean)[0]
          : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]);

      if (videoId && /^[\w-]{11}$/.test(videoId)) {
        return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      }
    }
  } catch {
    return image;
  }

  return image;
}

function PostImage({ image, alt, className }) {
  return (
    <img
      src={getPostImageUrl(image)}
      alt={alt}
      className={className}
      onError={(event) => {
        event.currentTarget.hidden = true;
      }}
      onLoad={(event) => {
        event.currentTarget.hidden = false;
      }}
    />
  );
}

export default PostImage;
