import { useState } from "react";
import { ModelPreview } from "./model-preview";
import type { ModelViewerElement } from "@google/model-viewer";

const getPreviewFromGlbModel = async ({ viewerId }: { viewerId: string }) => {
  const modelViewer: ModelViewerElement = document.getElementById(
    viewerId
  ) as ModelViewerElement;

  if (modelViewer) {
    const blob = await modelViewer.toBlob({ idealAspect: false });

    return URL.createObjectURL(blob);
  } else {
    return null;
  }
};

const ObjectPreviewer = () => {
  const [modelsList, setModelsList] = useState<FileList | null>(null);
  const [previewsList, setPreviewsList] = useState<string[]>([]);

  const createPreviews = async () => {
    if (!modelsList) return;

    const previewsListPromises = Array.from(modelsList).map((file, index) => {
      return getPreviewFromGlbModel({ viewerId: `${index}_model_id` }).then(
        (res) => res
      );
    });

    const previewsList = await Promise.all(previewsListPromises);

    const validPreviews = previewsList.filter((p): p is string => p !== null);

    setPreviewsList(validPreviews);
  };

  const downloadPreviews = () => {
    if (!modelsList || !previewsList.length) return;

    Array.from(modelsList).forEach((file, index) => {
      const link = document.createElement("a");
      link.href = previewsList[index];
      link.download = file.name.replace(/\.[^/.]+$/, "") + ".png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  return (
    <div className={`duration-500 flex flex-col gap-4 w-300`}>
      <div
        className={`flex flex-col justify-center items-center h-full p-6
                    border-2
                    duration-300 cursor-pointer rounded-[25px]
                    relative overflow-hidden`}
      >
        <input
          type="file"
          multiple
          onChange={(e) => setModelsList(e.target.files)}
        />
      </div>

      <button
        onClick={createPreviews}
      >{`Create All Previews (${modelsList?.length})`}</button>

      {previewsList.length > 0 && (
        <button
          onClick={downloadPreviews}
        >{`Download All Previews ${previewsList.length}`}</button>
      )}
      <div className="flex gap-6 w-full">
        {modelsList && (
          <div className="mt-4 flex flex-col gap-6 w-full">
            {Array.from(modelsList).map((file, index) => (
              <ModelPreview
                key={index}
                id={index + "_model_id"}
                src={URL.createObjectURL(file)}
                className="w-full aspect-square bg-white"
              />
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-col gap-6 w-full">
          {previewsList.map((file, index) => (
            <img
              key={index + "_preview"}
              id={index + "_model_id"}
              src={file}
              className="w-full aspect-square rounded-2xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export { ObjectPreviewer };
