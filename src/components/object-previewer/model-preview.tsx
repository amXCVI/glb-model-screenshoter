import "@google/model-viewer";

const ModelPreview = ({
  className,
  id,
  src,
}: {
  className?: string;
  id: string;
  src?: string;
}) => {
  return (
    <div className={`border rounded-2xl ${className}`}>
      {/* @ts-ignore */}
      <model-viewer
        src={src}
        id={id}
        loading="lazy"
        shadow-intensity="1"
        camera-controls
        orbit-sensitivity="0.6"
        // autoplay
        data-ar
        ar-status="not-presenting"
        ar-modes="webxr scene-viewer quick-look"
        style={{ width: "100%", height: "100%", display: "flex" }}
        className={"ar-model-preview"}
      />
    </div>
  );
};

export { ModelPreview };
