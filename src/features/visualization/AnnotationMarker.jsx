import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

export default function AnnotationMarker({ item, active, onFocus }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = active ? "#b83d20" : "#176e67";
    ctx.strokeStyle = "white";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(64, 64, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "bold 76px sans-serif";
    ctx.fillText(String(item.number), 64, 90, 90);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, [item.number, active]);
  useEffect(() => () => texture.dispose(), [texture]);
  const size = active ? .078 : .059;
  return <sprite position={item.position.map((v,i) => v + .009 * (item.normal?.[i] || 0))}
    scale={[size,size,1]} renderOrder={1000} onPointerDown={e => e.stopPropagation()}
    onPointerUp={e => e.stopPropagation()} onClick={e => {
      e.stopPropagation();
      if (e.delta <= 4 && onFocus) onFocus(item.id);
    }}>
    <spriteMaterial map={texture} depthTest depthWrite={false} toneMapped={false} />
  </sprite>;
}
