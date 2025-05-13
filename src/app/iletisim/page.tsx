"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import emailjs from "emailjs-com";
import { useRouter } from "next/navigation";

interface FormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  title: string;
  message: string;
}

const RezervasyonPage = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phoneNumber: "",
    email: "",
    title: "",
    message: "",
  });

  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Form verilerini Email.js'e gönder
    const templateParams = {
      full_name: formData.fullName,
      phone: formData.phoneNumber,
      email: formData.email,
      title: formData.title,
      message: formData.message,
    };

    // Email.js API çağrısı
    emailjs
      .send(
        "service_xzpihrv", // Email.js servis ID'nizi buraya girin
        "template_omi8p4v", // Email.js şablon ID'nizi buraya girin
        templateParams,
        "ce_pZYQ0R1AWNs_7n" // Email.js kullanıcı ID'nizi buraya girin
      )
      .then(() => {
        setShowModal(true);
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Bir hata oluştu. Lütfen tekrar deneyin.");
      });
  };

  const handleModalConfirm = () => {
    setShowModal(false);
    router.push("/");
  };

  return (
    <>
      <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 ">
        <h1 className="text-2xl font-semibold text-center mb-6">Bize Ulaşın</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-6 mb-4">
            <div className="mb-4">
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-gray-700"
              >
                Adınız Soyadınız:
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                E-posta:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-6 mb-4">
            <div className="mb-4">
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium text-gray-700"
              >
                Telefon Numaranız:
              </label>
              <input
              type="number"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              inputMode="numeric" // Mobilde sadece sayı klavyesi açılır
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500
    [&::-webkit-inner-spin-button]:appearance-none
    [&::-webkit-outer-spin-button]:appearance-none
    [appearance:textfield]"
            />
            </div>
            <div >
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700"
              >
                Konu:
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="mb-4">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700"
            >
              Mesaj:
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="mb-4">
            <button
              type="submit"
              className="w-full py-2  text-white font-semibold rounded-md shadow-md bg-rose-500 hover:bg-rose-600"
            >
              Gönder
            </button>
          </div>
        </form>
      </div>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600/70 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full text-center">
            <p className="mb-6">
              Mesajınız iletildi. Sizinle iletişime geçilecektir.
            </p>
            <button
              onClick={handleModalConfirm}
              className="bg-rose-500 hover:bg-rose-600 text-white py-2 px-4 rounded "
            >
              Tamam
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default RezervasyonPage;
