const PDF_FIELD = /(?:pdfs?|document(?:ation)?|file|brochure|prospectus|download|attachment)(?:url|link)?$/i;
const IMAGE_FIELD = /(?:images?|imgs?|logos?|photos?|banners?|heroes?|avatars?|thumbnails?|covers?|backgrounds?|posters?|icons?|flags?)(?:url|src|light|dark)?$/i;
const PDF_FILE = /\.pdf(?:[?#].*)?$/i;
const IMAGE_FILE = /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i;
const IMAGE_TEXT_FIELD = /(?:alt|alttext|caption|description|label|title|text)$/i;

export function getMediaKind(name, value) {
  if (typeof value !== "string") return null;
  const fieldName = String(name);
  const currentValue = value.trim();

  if (PDF_FIELD.test(fieldName) || PDF_FILE.test(currentValue)) return "pdf";
  if (IMAGE_TEXT_FIELD.test(fieldName)) return null;
  if (IMAGE_FILE.test(currentValue)) return "image";

  const isIconField = /^(?:icons?|flags?)(?:url|src)?$/i.test(fieldName);
  const hasMediaUrl = /^(?:https?:\/\/|\/|\.{1,2}\/)/i.test(currentValue);
  if (IMAGE_FIELD.test(fieldName) && (!isIconField || hasMediaUrl)) {
    return "image";
  }
  return null;
}
