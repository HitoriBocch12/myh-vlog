import React, { useState } from "react";
import { X, Lock, Unlock, Calendar, Link, Image, FileText, CheckCircle2, AlertTriangle, Loader2, Plus, Eye } from "lucide-react";
import { Video } from "../types";

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVideoAdded: () => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  onVideoAdded,
}) => {
  // Step 1: Authentication
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  // Step 2: Form state
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  });
  const [bilibiliUrl, setBilibiliUrl] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [description, setDescription] = useState("");

  // UI States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  if (!isOpen) return null;

  // Handle password submission
  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setAuthError("请输入管理密码");
      return;
    }

    // Try verifying password with a mock or real test call
    setAuthError("");
    setIsSubmitting(true);

    // We can do a quick check call or let the POST handle it. To let them log in first:
    // Let's do a request to POST /api/videos with mock fields to verify password, or just trust the client password.
    // To be perfectly robust, let's just use the password entered directly on form submission.
    // If they want to unlock the form locally first, they can type the password and we authenticate.
    // Since the backend checks the password upon submission, we can store it and verify.
    // We can also allow unlocking with "myh-vlog" (or custom password) on client first, and verify on submit.
    // Let's verify password by saving it and unlocking the form, then verifying at the API level!
    setIsSubmitting(false);
    setIsAuthenticated(true);
  };

  // Autocomplete Bilibili Cover URL from BV if they want, or let them enter.
  // To make it easy, if they input BV code or full URL, we format it nicely.
  const handleBilibiliUrlChange = (val: string) => {
    setBilibiliUrl(val);
    // If they enter a BV ID (e.g. BV1yRKR61EYM), convert to full URL
    if (val.trim().startsWith("BV") && val.trim().length === 12) {
      setBilibiliUrl(`https://www.bilibili.com/video/${val.trim()}`);
    }
  };

  // Submit new video to backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date || !bilibiliUrl.trim() || !coverUrl.trim()) {
      setSubmitError("请填满所有必填项 (标题、日期、视频链接、封面图)");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/videos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password,
          title: title.trim(),
          date,
          bilibiliUrl: bilibiliUrl.trim(),
          coverUrl: coverUrl.trim(),
          description: description.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "发布失败，请检查密码或输入内容");
      }

      setSubmitSuccess(true);
      onVideoAdded(); // Trigger reload of videos list in parent

      // Reset form fields
      setTitle("");
      setBilibiliUrl("");
      setCoverUrl("");
      setDescription("");
      setTimeout(() => {
        setSubmitSuccess(false);
        onClose();
      }, 2000);
    } catch (err: any) {
      setSubmitError(err.message || "连接服务器失败");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs select-none">
      <div 
        className="w-full max-w-xl bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FB7299] text-white flex items-center justify-center">
              <Plus size={18} className="font-bold" />
            </div>
            <div>
              <h3 className="font-display font-black text-lg text-gray-900 tracking-tight">
                VLOG 管理与手动发布
              </h3>
              <p className="text-xs text-gray-400 font-mono tracking-wider uppercase">
                {isAuthenticated ? "AUTHORIZED SESSION" : "VERIFICATION REQUIRED"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-grow space-y-6">
          {!isAuthenticated ? (
            /* Authentication Screen */
            <form onSubmit={handleVerifyPassword} className="space-y-5">
              <div className="text-center space-y-2 py-4">
                <div className="w-12 h-12 rounded-full bg-pink-50 text-[#FB7299] flex items-center justify-center mx-auto">
                  <Lock size={22} />
                </div>
                <h4 className="font-sans font-bold text-gray-800 text-sm">
                  请输入管理者密码解锁手动发布权限
                </h4>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  仅有创作者本人能手动添加新视频，默认密码为 <code className="bg-gray-100 px-1 py-0.5 rounded font-mono text-pink-500">myh-vlog</code>
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                  ADMIN PASSWORD / 管理密码
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="请输入发布密码"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 hover:bg-gray-100/50 focus:bg-white rounded-xl border border-gray-200 focus:border-[#FB7299] focus:ring-2 focus:ring-pink-100 transition-all text-sm outline-none font-mono"
                    autoFocus
                  />
                  <Lock className="absolute left-3.5 top-3.5 text-gray-400" size={16} />
                </div>
              </div>

              {authError && (
                <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-red-600 text-xs flex items-center gap-2">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#FB7299] hover:bg-[#E85B81] text-white font-bold text-sm tracking-wider uppercase transition-all shadow-md shadow-pink-100 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <Unlock size={15} />
                    <span>验证密码并解锁</span>
                  </>
                )}
              </button>
            </form>
          ) : submitSuccess ? (
            /* Success Screen */
            <div className="text-center space-y-3 py-12 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-green-50 text-green-500 flex items-center justify-center mx-auto">
                <CheckCircle2 size={36} className="animate-bounce" />
              </div>
              <h4 className="font-sans font-black text-xl text-gray-900">
                新视频发布成功！
              </h4>
              <p className="text-sm text-gray-500 max-w-sm mx-auto">
                您的视频已被写入归档并自动生成，网站已完成同步更新！
              </p>
            </div>
          ) : (
            /* Create Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              {submitError && (
                <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-red-600 text-xs flex items-center gap-2">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 tracking-wider uppercase flex items-center gap-1.5">
                  <FileText size={13} className="text-gray-400" />
                  视频标题 <span className="text-[#FB7299]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如：万盛的街头还有端午气氛吗？"
                  className="w-full px-4 py-2.5 bg-gray-50 hover:bg-gray-100/50 focus:bg-white rounded-xl border border-gray-200 focus:border-[#FB7299] focus:ring-2 focus:ring-pink-100 transition-all text-sm outline-none"
                />
              </div>

              {/* Row: Date + Bilibili Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 tracking-wider uppercase flex items-center gap-1.5">
                    <Calendar size={13} className="text-gray-400" />
                    发布日期 <span className="text-[#FB7299]">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 hover:bg-gray-100/50 focus:bg-white rounded-xl border border-gray-200 focus:border-[#FB7299] focus:ring-2 focus:ring-pink-100 transition-all text-sm outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 tracking-wider uppercase flex items-center gap-1.5">
                    <Link size={13} className="text-gray-400" />
                    B站视频链接 / BV号 <span className="text-[#FB7299]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={bilibiliUrl}
                    onChange={(e) => handleBilibiliUrlChange(e.target.value)}
                    placeholder="输入 BV1xx... 或 B站完整链接"
                    className="w-full px-4 py-2.5 bg-gray-50 hover:bg-gray-100/50 focus:bg-white rounded-xl border border-gray-200 focus:border-[#FB7299] focus:ring-2 focus:ring-pink-100 transition-all text-sm outline-none"
                  />
                </div>
              </div>

              {/* Cover URL */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 tracking-wider uppercase flex items-center gap-1.5">
                  <Image size={13} className="text-gray-400" />
                  视频封面图 URL <span className="text-[#FB7299]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={coverUrl}
                  onChange={(e) => setCoverUrl(e.target.value)}
                  placeholder="可贴入 B站封面图片链接 (以 http 开头)"
                  className="w-full px-4 py-2.5 bg-gray-50 hover:bg-gray-100/50 focus:bg-white rounded-xl border border-gray-200 focus:border-[#FB7299] focus:ring-2 focus:ring-pink-100 transition-all text-sm outline-none font-mono"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 tracking-wider uppercase flex items-center gap-1.5">
                  <FileText size={13} className="text-gray-400" />
                  视频简介 / 视频描述 (选填)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="在此写下对本次 Vlog 的记忆、感想或使用音乐等..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-gray-50 hover:bg-gray-100/50 focus:bg-white rounded-xl border border-gray-200 focus:border-[#FB7299] focus:ring-2 focus:ring-pink-100 transition-all text-sm outline-none resize-none"
                />
              </div>

              {/* Live Card Preview Section */}
              <div className="border border-dashed border-gray-200 rounded-xl p-4 bg-gray-50/50">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-[#FB7299] tracking-wider uppercase cursor-pointer"
                >
                  <Eye size={14} />
                  <span>{showPreview ? "隐藏日历网格预览" : "显示日历网格预览"}</span>
                </button>

                {showPreview && title && coverUrl && (
                  <div className="mt-3 max-w-[200px] mx-auto border border-gray-100 rounded bg-white overflow-hidden shadow-sm animate-in fade-in duration-200">
                    <p className="text-[9px] font-mono font-bold text-gray-400 mb-1 px-1">CALENDAR CELL PREVIEW:</p>
                    <div className="relative aspect-video w-full overflow-hidden">
                      <img
                        src={coverUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          // Fallback placeholder if cover fails to load due to referrer
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&auto=format&fit=crop&q=60";
                        }}
                      />
                      <span className="absolute top-1 left-1.5 text-xs font-display font-black text-white day-number-stroke">
                        {date ? parseInt(date.split("-")[2], 10) : 1}
                      </span>
                      <div className="absolute bottom-0 left-0 right-0 p-1 bg-gradient-to-t from-black/50 to-transparent">
                        <p className="text-[8px] font-bold text-white leading-none line-clamp-1 title-shadow">
                          {title}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAuthenticated(false)}
                  className="px-4 py-3 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                >
                  锁定权限
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-grow py-3 bg-[#FB7299] hover:bg-[#E85B81] text-white rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-pink-100 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      <span>发布并写入归档</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
