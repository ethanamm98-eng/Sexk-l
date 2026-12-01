"use client";

import Swal from "sweetalert2";

type Confirmation = {
  title: string;
  text: string;
  confirmText: string;
};

export async function confirmAction({ title, text, confirmText }: Confirmation) {
  const result = await Swal.fire({
    title,
    text,
    icon: "question",
    iconColor: "#ff55b6",
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Cancelar",
    focusCancel: true,
    reverseButtons: true,
    buttonsStyling: false,
    background: "#fffafd",
    color: "#583266",
    customClass: {
      popup: "!rounded-[28px] !border !border-[#ead5fc] !px-6 !pb-8 !shadow-2xl",
      title: "!font-sans !text-3xl !text-[#8b1ac8]",
      htmlContainer: "!font-readable !text-base !leading-relaxed",
      actions: "!flex !flex-wrap !justify-center !gap-3 !px-3",
      confirmButton: "!cursor-pointer !rounded-full !border-0 !bg-gradient-to-r !from-[#ff55b6] !to-[#8b1ac8] !px-6 !py-3 !font-readable !text-base !font-semibold !text-white !shadow-md transition-transform hover:!-translate-y-0.5 focus-visible:!outline-2 focus-visible:!outline-[#8b1ac8]",
      cancelButton: "!cursor-pointer !rounded-full !border !border-[#ead5fc] !bg-white !px-6 !py-3 !font-readable !text-base !font-semibold !text-[#8b1ac8] hover:!bg-[#faf4ff] focus-visible:!outline-2 focus-visible:!outline-[#8b1ac8]",
    },
  });

  return result.isConfirmed;
}
