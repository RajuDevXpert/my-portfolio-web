"use client";

import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

export default function LightboxViewer({ open, close, slides, index = 0 }) {
  const isSingle = !slides || slides.length <= 1;
  const plugins = isSingle
    ? [Zoom, Fullscreen, Captions]
    : [Zoom, Fullscreen, Captions, Counter, Slideshow];

  return (
    <Lightbox
      open={open}
      close={close}
      index={index}
      slides={slides}
      plugins={plugins}
      carousel={{ finite: isSingle }}
      slideshow={{ autoplay: false, delay: 3000 }}
      controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
      captions={{ showToggle: false, descriptionTextAlign: "center" }}
      render={
        isSingle
          ? {
              buttonPrev: () => null,
              buttonNext: () => null,
            }
          : undefined
      }
      styles={{
        container: { backgroundColor: "rgba(0, 0, 0, 0.92)" },
      }}
    />
  );
}
