import { getImageProps } from "next/image";
import { imageUrl } from "@/utils/metadata";

const GOLD = "#c9aa67";
const IVORY = "#f4eee2";
const PNG = "image/png";

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

async function loadTokenImage(tokenId: string, size: number) {
  const { props } = getImageProps({
    src: imageUrl(tokenId),
    alt: "",
    width: size,
    height: size,
  });
  try {
    // Next's same-origin optimizer resizes the original and keeps the canvas readable.
    return await loadImage(props.src);
  } catch {
    throw new Error(`Could not load the artwork for Lady #${tokenId}.`);
  }
}

export async function createWrapShareImage(tokenIds: readonly string[]) {
  const count = tokenIds.length;
  if (!count || tokenIds.some((id) => !/^\d{1,4}$/.test(id))) {
    throw new Error("Could not read the wrapped token IDs.");
  }

  const width = 1120;
  const margin = 64;
  const top = 268;
  const columns = count <= 3 ? count : Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / columns);
  const gap = Math.min(14, Math.floor(144 / columns));
  const tile = Math.min(
    440,
    Math.floor((width - 2 * margin - (columns - 1) * gap) / columns),
  );
  const gridBottom = top + rows * tile + (rows - 1) * gap;
  const height = gridBottom + 118;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the wrap image.");

  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#291e19");
  background.addColorStop(0.5, "#14110e");
  background.addColorStop(1, "#211914");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "#766144";
  context.lineWidth = 2;
  context.strokeRect(24, 24, width - 48, height - 48);

  const emblem = await loadImage("/images/fame/gold-leaf-square-nobg.png");
  const emblemWidth = (130 * emblem.naturalWidth) / emblem.naturalHeight;
  context.drawImage(emblem, width - margin - emblemWidth, 70, emblemWidth, 130);

  context.fillStyle = GOLD;
  context.font = "600 24px system-ui, sans-serif";
  context.fillText("F A M E   L A D Y   S O C I E T Y", margin, 89);
  context.fillStyle = IVORY;
  context.font = "italic 112px Georgia, serif";
  context.fillText("It’s a wrap.", margin - 7, 198);
  context.fillStyle = GOLD;
  context.fillRect(margin, 231, width - 2 * margin, 2);

  // Bound concurrent decodes and draw each batch before loading the next.
  const batchSize = 8;
  for (let start = 0; start < count; start += batchSize) {
    const batch = tokenIds.slice(start, start + batchSize);
    const images = await Promise.all(
      batch.map((id) => loadTokenImage(id, Math.max(16, Math.ceil(tile / 2)))),
    );
    images.forEach((image, offset) => {
      const index = start + offset;
      const row = Math.floor(index / columns);
      const rowCount = Math.min(columns, count - row * columns);
      const rowWidth = rowCount * tile + (rowCount - 1) * gap;
      const x =
        Math.floor((width - rowWidth) / 2) + (index % columns) * (tile + gap);
      const y = top + row * (tile + gap);
      context.drawImage(image, x, y, tile, tile);
      context.strokeStyle = "#a68956";
      context.lineWidth = 1;
      context.strokeRect(x + 0.5, y + 0.5, tile - 1, tile - 1);

      if (tile >= 100) {
        const label = `#${batch[offset]}`;
        context.font = "600 16px system-ui, sans-serif";
        context.fillStyle = "#15100e";
        context.fillRect(
          x + 8,
          y + tile - 34,
          context.measureText(label).width + 16,
          26,
        );
        context.fillStyle = IVORY;
        context.fillText(label, x + 16, y + tile - 15);
      }
    });
  }

  const footer = gridBottom + 70;
  context.fillStyle = GOLD;
  context.fillRect(margin, gridBottom + 32, width - 2 * margin, 2);
  context.font = "600 23px system-ui, sans-serif";
  context.fillText(
    `${count.toLocaleString("en-US")} ${count === 1 ? "LADY" : "LADIES"} WRAPPED`,
    margin,
    footer,
  );
  context.textAlign = "right";
  context.fillText("#ItsAWrap", width - margin, footer);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Could not export the wrap image."));
    }, PNG);
  });
}

export async function copyWrapShareImage(image: Promise<Blob>) {
  if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
    return false;
  }
  try {
    // Start the write within the click gesture, even while the PNG is rendering.
    await navigator.clipboard.write([new ClipboardItem({ [PNG]: image })]);
    return true;
  } catch {
    return false;
  }
}

export function downloadWrapShareImage(image: Blob) {
  const url = URL.createObjectURL(image);
  const link = document.createElement("a");
  link.href = url;
  link.download = "fame-lady-society-wrap.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser time to start the download before releasing the URL.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
