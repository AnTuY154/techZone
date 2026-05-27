"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/common/Button";

interface ContactFormValues {
  fullName: string;
  phone: string;
  email?: string;
  product?: string;
  message: string;
}

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  function onSubmit() {
    setIsSubmitted(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-2">
        <label htmlFor="fullName" className="text-sm font-semibold text-slate-800">Họ và tên</label>
        <input id="fullName" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("fullName", { required: "Vui lòng nhập họ và tên" })} />
        {errors.fullName ? <p className="text-sm text-red-600">{errors.fullName.message}</p> : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="phone" className="text-sm font-semibold text-slate-800">Số điện thoại</label>
          <input id="phone" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("phone", { required: "Vui lòng nhập số điện thoại", pattern: { value: /^[0-9+\s]{9,15}$/, message: "Số điện thoại chưa hợp lệ" } })} />
          {errors.phone ? <p className="text-sm text-red-600">{errors.phone.message}</p> : null}
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-semibold text-slate-800">Email</label>
          <input id="email" type="email" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("email")} />
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="product" className="text-sm font-semibold text-slate-800">Sản phẩm quan tâm</label>
        <input id="product" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("product")} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-semibold text-slate-800">Nội dung</label>
        <textarea id="message" rows={5} className="rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("message", { required: "Vui lòng nhập nội dung", minLength: { value: 10, message: "Nội dung tối thiểu 10 ký tự" } })} />
        {errors.message ? <p className="text-sm text-red-600">{errors.message.message}</p> : null}
      </div>
      {isSubmitted ? (
        <p className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          Cảm ơn bạn, TechZone đã ghi nhận thông tin liên hệ.
        </p>
      ) : null}
      <Button type="submit" variant="secondary">
        <Send size={18} />
        Gửi liên hệ
      </Button>
    </form>
  );
}
