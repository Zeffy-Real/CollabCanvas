"use client";

import { useEffect, useRef, useCallback } from "react";
import { useCanvasStore, CanvasTool } from "@/lib/canvas-store";

export default function CanvasEditor({
  onCanvasReady,
  onSave,
}: {
  onCanvasReady?: (canvas: any) => void;
  onSave?: () => void;
}) {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<any>(null);
  const canvasRef = useRef<any>(null);
  const { tool, zoom, pushUndo, setZoom } = useCanvasStore();

  // Initialize Fabric.js
  useEffect(() => {
    let disposed = false;
    import("fabric").then((mod) => {
      if (disposed) return;
      const fabric = (mod as any).fabric || mod;
      fabricRef.current = fabric;

      const canvas = new fabric.Canvas(canvasElRef.current!, {
        width: 3000,
        height: 2000,
        backgroundColor: "#ffffff",
        selection: true,
        preserveObjectStacking: true,
        renderOnAddRemove: false,
      });

      // Zoom with mouse wheel
      canvas.on("mouse:wheel", (opt: any) => {
        const delta = opt.e.deltaY;
        let newZoom = canvas.getZoom() * (delta > 0 ? 0.95 : 1.05);
        newZoom = Math.max(0.1, Math.min(5, newZoom));
        canvas.zoomToPoint({ x: opt.e.offsetX, y: opt.e.offsetY }, newZoom);
        setZoom(Math.round(newZoom * 100));
        opt.e.preventDefault();
        opt.e.stopPropagation();
      });

      // Pan with space+drag or middle mouse button
      let isPanning = false;
      canvas.on("mouse:down", (opt: any) => {
        if (opt.e.altKey || opt.e.button === 1) {
          isPanning = true;
          canvas.selection = false;
        }
      });
      canvas.on("mouse:move", (opt: any) => {
        if (isPanning) {
          const vpt = canvas.viewportTransform!;
          vpt[4] += opt.e.movementX;
          vpt[5] += opt.e.movementY;
          canvas.requestRenderAll();
        }
      });
      canvas.on("mouse:up", () => {
        isPanning = false;
        canvas.selection = true;
      });

      // Snap to alignment guides
      canvas.on("object:moving", (opt: any) => {
        const obj = opt.target;
        if (!obj) return;
        const canvasObjects = canvas.getObjects();
        const objCenter = obj.getCenterPoint();
        const objBounds = obj.getBoundingRect();

        for (const other of canvasObjects) {
          if (other === obj) continue;
          const otherCenter = other.getCenterPoint();
          const otherBounds = other.getBoundingRect();

          // Horizontal alignment
          if (Math.abs(objCenter.x - otherCenter.x) < 6) {
            obj.set({ left: otherCenter.x - objBounds.width / 2 });
            showGuide(canvas, objCenter.x, 0, objCenter.x, canvas.height!);
          }
          // Vertical alignment
          if (Math.abs(objCenter.y - otherCenter.y) < 6) {
            obj.set({ top: otherCenter.y - objBounds.height / 2 });
            showGuide(canvas, 0, objCenter.y, canvas.width!, objCenter.y);
          }
        }
      });

      canvas.on("object:modified", () => {
        const json = JSON.stringify(canvas.toJSON());
        pushUndo(json);
      });

      canvasRef.current = canvas;
      onCanvasReady?.(canvas);
      canvas.requestRenderAll();
    });

    return () => {
      disposed = true;
      canvasRef.current?.dispose();
    };
  }, []);

  // Handle tool changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !fabricRef.current) return;

    canvas.isDrawingMode = false;
    canvas.selection = tool === "select";

    switch (tool) {
      case "draw":
        canvas.isDrawingMode = true;
        canvas.freeDrawingBrush.width = 3;
        canvas.freeDrawingBrush.color = "#1a237e";
        break;
      case "rect":
      case "circle":
      case "diamond":
      case "triangle":
      case "text":
      case "line":
      case "image":
        canvas.selection = false;
        break;
    }

    // Remove existing click handlers
    canvas.off("mouse:down");
    canvas.off("mouse:up");

    if (tool !== "select" && tool !== "draw") {
      let isDown = false;
      let origX = 0;
      let origY = 0;
      let shape: any = null;

      canvas.on("mouse:down", (opt: any) => {
        if (opt.e.altKey || opt.e.button === 1) return;
        isDown = true;
        const pointer = canvas.getPointer(opt.e);
        origX = pointer.x;
        origY = pointer.y;

        const fabric = fabricRef.current;
        if (tool === "rect") {
          shape = new fabric.Rect({ left: origX, top: origY, width: 0, height: 0, fill: "#e3f2fd", stroke: "#311b92", strokeWidth: 2, rx: 6, ry: 6 });
        } else if (tool === "circle") {
          shape = new fabric.Ellipse({ left: origX, top: origY, rx: 0, ry: 0, fill: "#e8f5e9", stroke: "#2e7d32", strokeWidth: 2 });
        } else if (tool === "diamond") {
          shape = new fabric.Rect({ left: origX, top: origY, width: 0, height: 0, fill: "#fff3e0", stroke: "#e65100", strokeWidth: 2, rx: 10, ry: 10 });
        } else if (tool === "triangle") {
          shape = new fabric.Triangle({ left: origX, top: origY, width: 0, height: 0, fill: "#f3e5f5", stroke: "#6a1b9a", strokeWidth: 2 });
        } else if (tool === "line") {
          shape = new fabric.Line([origX, origY, origX, origY], { stroke: "#424242", strokeWidth: 2 });
        }

        if (shape) {
          canvas.add(shape);
          canvas.requestRenderAll();
        }
      });

      canvas.on("mouse:move", (opt: any) => {
        if (!isDown || !shape) return;
        const pointer = canvas.getPointer(opt.e);

        if (tool === "rect" || tool === "diamond") {
          shape.set({
            width: Math.abs(pointer.x - origX),
            height: Math.abs(pointer.y - origY),
            left: pointer.x < origX ? pointer.x : origX,
            top: pointer.y < origY ? pointer.y : origY,
          });
        } else if (tool === "circle") {
          const rx = Math.abs(pointer.x - origX) / 2;
          const ry = Math.abs(pointer.y - origY) / 2;
          shape.set({
            rx, ry,
            left: Math.min(pointer.x, origX),
            top: Math.min(pointer.y, origY),
          });
        } else if (tool === "triangle") {
          shape.set({
            width: Math.abs(pointer.x - origX),
            height: Math.abs(pointer.y - origY),
            left: pointer.x < origX ? pointer.x : origX,
            top: pointer.y < origY ? pointer.y : origY,
          });
        } else if (tool === "line") {
          shape.set({ x2: pointer.x, y2: pointer.y });
        }
        canvas.requestRenderAll();
      });

      canvas.on("mouse:up", () => {
        if (!isDown) return;
        isDown = false;
        if (shape && (tool === "rect" || tool === "circle" || tool === "diamond" || tool === "triangle")) {
          if (shape.width! * shape.height! < 400) {
            // Too small, make default size
            shape.set({ width: 140, height: 80 });
          }
        }
        if (shape) {
          const json = JSON.stringify(canvas.toJSON());
          pushUndo(json);
        }
        shape = null;
        canvas.requestRenderAll();
      });
    }

    // Text tool - click to add
    if (tool === "text") {
      canvas.on("mouse:down", (opt: any) => {
        if (opt.e.altKey) return;
        const pointer = canvas.getPointer(opt.e);
        const fabric = fabricRef.current;
        const text = new fabric.Textbox("双击编辑文本", {
          left: pointer.x,
          top: pointer.y,
          width: 150,
          fontSize: 16,
          fill: "#333",
          fontFamily: 'PingFang SC, Microsoft YaHei, sans-serif',
          editable: true,
        });
        canvas.add(text);
        canvas.setActiveObject(text);
        pushUndo(JSON.stringify(canvas.toJSON()));
        canvas.requestRenderAll();
      });
    }
  }, [tool]);

  return (
    <canvas
      ref={canvasElRef}
      style={{ display: "block", cursor: tool === "draw" ? "crosshair" : tool === "select" ? "default" : "crosshair" }}
    />
  );
}

let guideLine: any = null;
function showGuide(canvas: any, x1: number, y1: number, x2: number, y2: number) {
  if (guideLine) canvas.remove(guideLine);
  const fabric = (window as any).fabric;
  guideLine = new (fabric?.Line || fabric?.fabric?.Line)([x1, y1, x2, y2], {
    stroke: "#2196f3",
    strokeWidth: 1,
    strokeDashArray: [5, 5],
    selectable: false,
    evented: false,
    excludeFromExport: true,
  });
  canvas.add(guideLine);
  canvas.requestRenderAll();
  setTimeout(() => {
    if (guideLine) { canvas.remove(guideLine); guideLine = null; canvas.requestRenderAll(); }
  }, 500);
}

// Expose helper for other components
export function addElement(canvas: any, type: string) {
  // This is called programmatically from panels
  const fabric = (window as any).fabric;
  if (!fabric || !canvas) return null;

  let obj: any;
  switch (type) {
    case "rect":
      obj = new fabric.Rect({ left: 400, top: 300, width: 140, height: 80, fill: "#e3f2fd", stroke: "#311b92", strokeWidth: 2, rx: 6, ry: 6 });
      break;
    case "circle":
      obj = new fabric.Ellipse({ left: 400, top: 300, rx: 60, ry: 40, fill: "#e8f5e9", stroke: "#2e7d32", strokeWidth: 2 });
      break;
    case "diamond":
      obj = new fabric.Rect({ left: 400, top: 300, width: 120, height: 70, fill: "#fff3e0", stroke: "#e65100", strokeWidth: 2, rx: 12, ry: 12 });
      break;
    case "triangle":
      obj = new fabric.Triangle({ left: 400, top: 300, width: 80, height: 60, fill: "#f3e5f5", stroke: "#6a1b9a", strokeWidth: 2 });
      break;
    case "sticky":
      obj = new fabric.Rect({ left: 400, top: 300, width: 160, height: 120, fill: "#ffeb3b", stroke: null, rx: 2, ry: 2 });
      break;
    default:
      return null;
  }
  canvas.add(obj);
  canvas.setActiveObject(obj);
  canvas.requestRenderAll();
  return obj;
}

export function loadDiagramObjects(canvas: any, objects: any[]) {
  if (!canvas) return;
  objects.forEach((objData: any) => {
    const fabric = (window as any).fabric;
    if (!fabric) return;
    let obj: any;
    const cls = objData.type === "circle" ? fabric.Ellipse :
      objData.type === "diamond" ? fabric.Rect :
      objData.type === "triangle" ? fabric.Triangle :
      objData.type === "line" ? fabric.Line :
      objData.type === "textbox" ? fabric.Textbox :
      objData.type === "rect" ? fabric.Rect : null;
    if (!cls) return;

    if (objData.type === "circle") {
      const r = (objData.rx || 60) / 2;
      obj = new cls({ ...objData, rx: r, ry: r });
    } else if (objData.type === "line") {
      obj = new cls([objData.left || 0, objData.top || 0, objData.x2 || 100, objData.y2 || 100], objData);
    } else {
      obj = new cls(objData);
    }
    canvas.add(obj);
  });
  canvas.requestRenderAll();
}
