import { FiExternalLink } from "react-icons/fi";
import {
  getGoogleDrivePreviewUrl,
  isSafeResourceUrl,
} from "@/shared/utils/resourceUrl";

type AboutEntryResourceLinksProps = {
  label: string;
  resourceUrl: string;
  showResource: boolean;
};

export default function AboutEntryResourceLinks({
  label,
  resourceUrl,
  showResource,
}: AboutEntryResourceLinksProps) {
  const isSafeUrl = Boolean(resourceUrl) && isSafeResourceUrl(resourceUrl);
  const previewUrl = getGoogleDrivePreviewUrl(resourceUrl);

  return (
    <>
      {isSafeUrl ? (
        <a
          href={resourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-cyan-200"
        >
          <FiExternalLink aria-hidden="true" />
          Open resource
        </a>
      ) : null}
      {showResource && previewUrl ? (
        <details className="w-full">
          <summary className="cursor-pointer text-sm text-slate-400 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300">
            Preview certificate
          </summary>
          <iframe
            title={`${label} preview`}
            src={previewUrl}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="mt-3 h-96 w-full rounded-xl border border-white/10"
          />
        </details>
      ) : null}
    </>
  );
}
