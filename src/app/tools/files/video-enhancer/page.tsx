"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Film, RotateCcw } from "lucide-react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolFAQ from "@/components/common/ToolFAQ";

const defaults = { brightness: 100, contrast: 100, saturation: 100 };
const presets = {
  Natural: defaults,
  Vivid: { brightness: 105, contrast: 115, saturation: 125 },
  "Low light": { brightness: 135, contrast: 105, saturation: 110 },
  "Black & white": { brightness: 100, contrast: 115, saturation: 0 },
};
type Settings = typeof defaults;

export default function VideoEnhancerPage() {
  const video = useRef<HTMLVideoElement>(null);
  const resources = useRef({ source: "", output: "", stop: () => {} });
  const [source, setSource] = useState("");
  const [name, setName] = useState("");
  const [settings, setSettings] = useState<Settings>(defaults);
  const [original, setOriginal] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [output, setOutput] = useState("");
  const [extension, setExtension] = useState("webm");
  const [dimensions, setDimensions] = useState("");
  const audio = useRef<{ context: AudioContext; destination: MediaStreamAudioDestinationNode } | null>(null);
  const filter = `brightness(${settings.brightness}%) contrast(${settings.contrast}%) saturate(${settings.saturation}%)`;

  useEffect(() => {
    const current = resources.current;
    return () => {
      current.stop();
      URL.revokeObjectURL(current.source);
      URL.revokeObjectURL(current.output);
      void audio.current?.context.close();
    };
  }, []);

  function clearOutput() {
    URL.revokeObjectURL(resources.current.output);
    resources.current.output = "";
    setOutput("");
  }

  function load(file?: File) {
    if (!file || busy) return;
    setError("");
    if (!file.type.startsWith("video/")) {
      setError("Choose a video file supported by your browser.");
      return;
    }
    if (file.size > 500 * 1024 * 1024) {
      setError("Choose a video smaller than 500 MB to limit browser memory use.");
      return;
    }
    video.current?.pause();
    URL.revokeObjectURL(resources.current.source);
    clearOutput();
    resources.current.source = URL.createObjectURL(file);
    setSource(resources.current.source);
    setName(file.name.replace(/\.[^.]+$/, ""));
    setReady(false);
    setSettings(defaults);
    setOriginal(false);
    setProgress(0);
  }

  async function exportVideo() {
    const player = video.current;
    if (!player || !ready || busy) return;
    setError("");
    clearOutput();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx || !("filter" in ctx) || !canvas.captureStream || typeof MediaRecorder === "undefined") {
      setError("Video export requires canvas filters and MediaRecorder. Try a recent desktop Chrome or Edge browser.");
      return;
    }
    const mimeType = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"].find(type => MediaRecorder.isTypeSupported(type));
    if (!mimeType) {
      setError("This browser has no supported video recording format. Try Chrome or Edge.");
      return;
    }
    setBusy(true);
    setOriginal(false);
    setProgress(0);
    let stream: MediaStream | undefined;
    let recorder: MediaRecorder | undefined;
    let timer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;
    let failed = false;
    const previousMuted = player.muted;
    const cleanup = () => {
      clearInterval(timer);
      player.pause();
      player.onended = null;
      stream?.getVideoTracks().forEach(track => track.stop());
      player.muted = previousMuted;
      resources.current.stop = () => {};
    };
    try {
      player.pause();
      player.currentTime = 0;
      player.playbackRate = 1;
      canvas.width = player.videoWidth;
      canvas.height = player.videoHeight;
      ctx.filter = filter;
      ctx.drawImage(player, 0, 0, canvas.width, canvas.height);
      stream = canvas.captureStream(30);
      if (!audio.current) {
        const context = new AudioContext();
        const input = context.createMediaElementSource(player);
        const destination = context.createMediaStreamDestination();
        input.connect(destination);
        input.connect(context.destination);
        audio.current = { context, destination };
      }
      await audio.current.context.resume();
      audio.current.destination.stream.getAudioTracks().forEach(track => stream!.addTrack(track));
      recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 8_000_000 });
      const chunks: Blob[] = [];
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onerror = () => {
        failed = true;
        setError("Recording failed. Try a shorter video or a different browser.");
        cleanup();
        setBusy(false);
      };
      recorder.onstop = () => {
        cleanup();
        if (!cancelled && !failed && chunks.length) {
          resources.current.output = URL.createObjectURL(new Blob(chunks, { type: recorder!.mimeType }));
          setOutput(resources.current.output);
          setExtension(recorder!.mimeType.includes("mp4") ? "mp4" : "webm");
          setProgress(100);
        }
        setBusy(false);
      };
      resources.current.stop = () => {
        cancelled = true;
        if (recorder?.state !== "inactive") recorder?.stop();
        cleanup();
      };
      player.onended = () => { if (recorder?.state !== "inactive") recorder?.stop(); };
      player.muted = false;
      recorder.start(1000);
      await player.play();
      timer = setInterval(() => {
        ctx.filter = filter;
        ctx.drawImage(player, 0, 0, canvas.width, canvas.height);
        setProgress(Math.min(99, player.currentTime / player.duration * 100));
      }, 1000 / 30);
    } catch {
      failed = true;
      if (recorder && recorder.state !== "inactive") recorder.stop();
      cleanup();
      setBusy(false);
      setError("Could not export this video. Check that it plays correctly and try a recent desktop browser.");
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <ToolHeader title="Video Enhancer" description="Bring out the best in your footage. Adjust brightness, contrast, and color, then download your enhanced video without uploading a file." category="files" />
      <div className="my-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 p-6">
          <label className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-indigo-200 bg-white p-8 text-center focus-within:ring-2 focus-within:ring-indigo-500">
            <Film className="h-9 w-9 text-indigo-600" />
            <span className="font-semibold text-slate-900">Choose a video to enhance</span>
            <span className="text-sm text-slate-500">MP4, WebM, or other browser-playable video · Up to 500 MB</span>
            <input aria-label="Choose video" type="file" accept="video/*" disabled={busy} className="max-w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:font-semibold file:text-indigo-700" onChange={event => { load(event.target.files?.[0]); event.target.value = ""; }} />
          </label>
        </div>
        {source && <div className="grid gap-6 p-6 lg:grid-cols-[1fr_280px]">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl bg-slate-950">
              <video ref={video} src={source} controls={!busy} playsInline preload="metadata" className="max-h-[460px] w-full" style={{ filter: original ? "none" : filter }} onLoadedMetadata={event => {
                const player = event.currentTarget;
                // Some browser-recorded WebM files omit a duration header.
                if (player.duration === Infinity) {
                  player.currentTime = 1e10;
                  return;
                }
              }} onDurationChange={event => {
                const player = event.currentTarget;
                const valid = Number.isFinite(player.duration) && player.duration > 0 && player.videoWidth > 0;
                setReady(valid);
                if (valid) {
                  setDimensions(`${player.videoWidth} × ${player.videoHeight} · ${player.duration.toFixed(1)} seconds`);
                  if (player.currentTime > player.duration) player.currentTime = 0;
                }
              }} onError={() => { setReady(false); setError("This video cannot be decoded. Try a different file or convert it to MP4/WebM first."); }} />
            </div>
            <p className="mt-3 truncate text-sm font-medium text-slate-700">{name}</p>
            <p className="mt-1 text-xs text-slate-500">{dimensions}</p>
            <label className="mt-4 flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={original} disabled={busy} onChange={event => setOriginal(event.target.checked)} /> Preview original</label>
          </div>
          <fieldset disabled={busy} className="space-y-5 disabled:opacity-60">
            <legend className="mb-4 font-semibold text-slate-900">Enhancement settings</legend>
            <div className="flex flex-wrap gap-2">{Object.entries(presets).map(([label, values]) => <button key={label} type="button" onClick={() => { setSettings(values); clearOutput(); }} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:bg-indigo-50">{label}</button>)}</div>
            {(Object.keys(defaults) as (keyof Settings)[]).map(key => <label key={key} className="block text-sm text-slate-700"><span className="mb-2 flex justify-between"><span className="capitalize">{key}</span><span>{settings[key]}%</span></span><input className="w-full accent-indigo-600" type="range" min={key === "saturation" ? 0 : 50} max="200" value={settings[key]} onChange={event => { setSettings({ ...settings, [key]: Number(event.target.value) }); clearOutput(); }} /></label>)}
            <button type="button" onClick={() => { setSettings(defaults); clearOutput(); }} className="inline-flex items-center gap-2 text-sm text-slate-500"><RotateCcw className="h-4 w-4" />Reset adjustments</button>
          </fieldset>
        </div>}
        <div className="space-y-4 border-t border-slate-200 p-6">
          <p className="text-sm leading-relaxed text-slate-500">Export keeps the original dimensions and includes audio. It records at up to 30 fps in real time: keep this tab visible until it finishes. Output is WebM or MP4 depending on your browser. Color adjustments do not restore missing detail or upscale footage.</p>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {busy && <div role="status"><p className="mb-2 text-sm text-indigo-700">Exporting… {Math.round(progress)}%</p><progress className="h-2 w-full accent-indigo-600" max="100" value={progress} aria-label="Export progress" /></div>}
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={!ready || busy} onClick={exportVideo} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40">Enhance & export video</button>
            {busy && <button type="button" onClick={() => resources.current.stop()} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold">Cancel export</button>}
            {output && <a href={output} download={`${name}-enhanced.${extension}`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white"><Download className="h-4 w-4" />Download enhanced video</a>}
          </div>
        </div>
      </div>
      <ToolFAQ toolName="Video Enhancer" items={[
        { question: "Are my videos uploaded?", answer: "No. Preview, adjustments, and recording happen locally in your browser. Files are never sent to a server." },
        { question: "Does this use AI upscaling?", answer: "No. This tool adjusts brightness, contrast, and saturation. It preserves the original resolution and cannot recover detail missing from the source video." },
        { question: "Why does export take as long as the video?", answer: "The browser records enhanced frames during playback. Keep the tab visible and your device awake. Long videos require more memory; shorter clips work best." },
      ]} />
    </div>
  );
}
