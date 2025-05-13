"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import emailjs from "emailjs-com";
import { useRouter } from "next/navigation";

interface FormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  guestCount: string;
  packageSelection: string;
  eventAddress: string;
  specialNotes: string;
}

const RezervasyonPage = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phoneNumber: "",
    email: "",
    guestCount: "",
    packageSelection: "",
    eventAddress: "",
    specialNotes: "",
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
      guest_count: formData.guestCount,
      package_selection: formData.packageSelection,
      event_address: formData.eventAddress,
      extra_notes: formData.specialNotes,
    };

    // Email.js API çağrısı
    emailjs
      .send(
        "service_xzpihrv", // Email.js servis ID'nizi buraya girin
        "template_bqntijq", // Email.js şablon ID'nizi buraya girin
        templateParams,
        "ce_pZYQ0R1AWNs_7n" // Email.js kullanıcı ID'nizi buraya girin
      )
      .then((response) => {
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
      <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Etkinlik Formu
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-gray-700"
            >
              Ad Soyad:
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

          <div className="mb-4">
            <label
              htmlFor="phoneNumber"
              className="block text-sm font-medium text-gray-700"
            >
              Telefon:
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

          <div className="mb-4">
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

          <div className="mb-4">
            <label
              htmlFor="guestCount"
              className="block text-sm font-medium text-gray-700"
            >
              Misafir Sayısı:
            </label>
            <input
              type="number"
              id="guestCount"
              name="guestCount"
              value={formData.guestCount}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="packageSelection"
              className="block text-sm font-medium text-gray-700"
            >
              Paket Seçimi:
            </label>
            <select
              id="packageSelection"
              name="packageSelection"
              value={formData.packageSelection}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Paket Seçin</option>
              <option value="basic">Basic Paket</option>
              <option value="premium">Premium Paket</option>
              <option value="vip">VIP Paket</option>
            </select>
          </div>

          <div className="mb-4">
            <label
              htmlFor="eventAddress"
              className="block text-sm font-medium text-gray-700"
            >
              Etkinlik Adresi:
            </label>
            <input
              type="text"
              id="eventAddress"
              name="eventAddress"
              value={formData.eventAddress}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="specialNotes"
              className="block text-sm font-medium text-gray-700"
            >
              Özel Notlar:
            </label>
            <textarea
              id="specialNotes"
              name="specialNotes"
              value={formData.specialNotes}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-rose-500 focus:border-rose-500"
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
            <h2 className="text-xl font-semibold mb-4">Rezervasyon Başarılı</h2>
            <p className="mb-6">
              Rezervasyon bilgileriniz iletildi. Sizinle iletişime geçilecektir.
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
