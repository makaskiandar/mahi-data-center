import { useEffect, useRef, useState } from "react";
import { UserCheck, ArrowRight, ArrowLeft, Camera, Image, CloudUpload, RefreshCw } from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import { fileToDataUrl, resizeToDataUrl } from "../../utils/imageHelpers";

const SEMESTERS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];
const EMPTY = { name: "", rollNo: "", email: "", department: "", section: "", semester: "1st Semester" };

const inputClass =
  "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function VerificationModal({ initial, onSave, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [photo, setPhoto] = useState(initial?.photo || "");
  const [cameraOn, setCameraOn] = useState(false);
  const [error, setError] = useState("");
const [saving, setSaving] = useState(false); 
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const galleryRef = useRef(null);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ---- camera ----
  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  useEffect(() => stopCamera, []); // stop camera on unmount

  const startCamera = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      streamRef.current = stream;
      setCameraOn(true);
      // wait for <video> to render
      requestAnimationFrame(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      });
    } catch {
      setError("Couldn't access the camera. Allow permission or choose from gallery.");
    }
  };

  const capture = async () => {
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const resized = await resizeToDataUrl(canvas.toDataURL("image/jpeg"));
    setPhoto(resized);
    stopCamera();
  };

  const handleGallery = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Please choose an image file.");
    setError("");
    setPhoto(await resizeToDataUrl(await fileToDataUrl(file)));
  };

  // ---- steps ----
  const next = (e) => {
    e.preventDefault();
    setStep(2);
  };

 const save = async () => {
  if (!photo) return setError("Please add a profile photo.");
  setSaving(true);
  try {
    await onSave({ ...form, photo });
    onClose();
  } catch {
    setError("Couldn't save your profile. Please try again.");
    setSaving(false);
  }
};

  const stepPill = (n, label) => {
    const done = step > n;
    const active = step === n;
    return (
      <div
        className={`flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold ${
          active ? "bg-blue-600 text-white"
          : done ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-slate-100 text-slate-500"
        }`}
      >
        <span className={`w-6 h-6 rounded-full text-xs flex items-center justify-center ${active ? "bg-white/25" : "bg-white"}`}>
          {n}
        </span>
        {label}
      </div>
    );
  };

  return (
    <Modal
      title="Student Verification"
      subtitle="Complete your student profile"
      icon={<UserCheck size={20} />}
      onClose={() => { stopCamera(); onClose(); }}
    >
      <div className="flex gap-3 mb-6">
        {stepPill(1, "Student Details")}
        {stepPill(2, "Live Photo & Confirm")}
      </div>

      {step === 1 && (
        <form onSubmit={next} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <label className="text-xs font-semibold text-slate-700">
              Full Name *
              <input required name="name" value={form.name} onChange={update} className={`${inputClass} mt-1.5`} />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Roll Number *
              <input required name="rollNo" value={form.rollNo} onChange={update} className={`${inputClass} mt-1.5`} />
            </label>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            Email Address *
            <input required type="email" name="email" value={form.email} onChange={update} className={`${inputClass} mt-1.5`} />
          </label>

          <div className="grid grid-cols-3 gap-4">
            <label className="text-xs font-semibold text-slate-700">
              Department *
              <input required name="department" value={form.department} onChange={update} className={`${inputClass} mt-1.5`} />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Section *
              <input required name="section" value={form.section} onChange={update} className={`${inputClass} mt-1.5`} />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Semester *
              <select name="semester" value={form.semester} onChange={update} className={`${inputClass} mt-1.5`}>
                {SEMESTERS.map((s) => (
                  <option key={s} value={`${s} Semester`}>{s} Sem</option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit">Next: Profile Photo <ArrowRight size={16} /></Button>
          </div>
        </form>
      )}

      {step === 2 && (
        <div>
          <div className="border border-slate-200 bg-slate-50 rounded-3xl py-8 px-6 flex flex-col items-center text-center">
            {cameraOn ? (
              <>
                <video ref={videoRef} autoPlay playsInline muted
                  className="w-64 h-64 object-cover rounded-full border-4 border-white shadow scale-x-[-1]" />
                <Button className="mt-5" onClick={capture}><Camera size={16} /> Capture</Button>
              </>
            ) : photo ? (
              <>
                <img src={photo} alt="preview"
                  className="w-44 h-44 object-cover rounded-full border-4 border-white shadow" />
                <p className="font-bold text-slate-900 mt-4">Looking good!</p>
                <div className="flex gap-3 mt-4">
                  <Button onClick={startCamera}><RefreshCw size={14} /> Retake</Button>
                  <Button variant="outline" onClick={() => galleryRef.current.click()}>
                    <Image size={14} /> Choose another
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="w-24 h-24 rounded-full bg-blue-100 border-4 border-white shadow flex items-center justify-center text-blue-600">
                  <Camera size={30} />
                </div>
                <h3 className="font-bold text-slate-900 mt-4">Add Your Profile Photo</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Take a live selfie with your camera or pick a photo from your gallery.
                </p>
                <div className="flex gap-3 mt-5">
                  <Button onClick={startCamera}><Camera size={14} /> Take Live Photo</Button>
                  <Button variant="outline" onClick={() => galleryRef.current.click()}>
                    <Image size={14} /> Choose from Gallery
                  </Button>
                </div>
              </>
            )}
            <input ref={galleryRef} type="file" accept="image/*" hidden onChange={handleGallery} />
          </div>

          {error && <p className="text-sm text-rose-600 mt-3">{error}</p>}

          <div className="flex justify-between pt-5">
            <Button variant="secondary" onClick={() => { stopCamera(); setStep(1); }}>
              <ArrowLeft size={14} /> Back
            </Button>
<Button onClick={save} disabled={saving}>
  <CloudUpload size={16} /> {saving ? "Saving..." : "Save Profile"}
</Button>          </div>
        </div>
      )}
    </Modal>
  );
}