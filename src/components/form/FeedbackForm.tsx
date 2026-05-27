"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/common/Button";

interface FeedbackFormValues {
  customerName: string;
  productName?: string;
  rating: number;
  content: string;
}

export function FeedbackForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FeedbackFormValues>();

  function onSubmit() {
    setIsSubmitted(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-2">
        <label htmlFor="customerName" className="text-sm font-semibold text-slate-800">Tên khách hàng</label>
        <input id="customerName" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("customerName", { required: "Vui lòng nhập tên" })} />
        {errors.customerName ? <p className="text-sm text-red-600">{errors.customerName.message}</p> : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="productName" className="text-sm font-semibold text-slate-800">Sản phẩm đã mua</label>
          <input id="productName" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("productName")} />
        </div>
        <div className="grid gap-2">
          <label htmlFor="rating" className="text-sm font-semibold text-slate-800">Đánh giá</label>
          <select id="rating" className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("rating", { required: true, valueAsNumber: true })}>
            <option value={5}>5 sao</option>
            <option value={4}>4 sao</option>
            <option value={3}>3 sao</option>
            <option value={2}>2 sao</option>
            <option value={1}>1 sao</option>
          </select>
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="content" className="text-sm font-semibold text-slate-800">Nội dung phản hồi</label>
        <textarea id="content" rows={5} className="rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" {...register("content", { required: "Vui lòng nhập phản hồi", minLength: { value: 10, message: "Nội dung tối thiểu 10 ký tự" } })} />
        {errors.content ? <p className="text-sm text-red-600">{errors.content.message}</p> : null}
      </div>
      {isSubmitted ? (
        <p className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          Cảm ơn bạn đã gửi phản hồi cho TechZone.
        </p>
      ) : null}
      <Button type="submit" variant="secondary">
        <Send size={18} />
        Gửi phản hồi
      </Button>
    </form>
  );
}
