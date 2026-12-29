"use client";

import { useEffect, useState } from "react";
import { fetchCryptoData, Crypto } from "@/services/service";
import CryptoTable from "@/components/CryptoTable";
import CryptoSearch from "@/components/CryptoSearch";

export default function PricesPage() {
  const [crypto, setCrypto] = useState<Crypto[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let loading = false;

    const load = async () => {
      if (document.hidden || loading) return;
      loading = true;
      try {
        const data = await fetchCryptoData();
        setCrypto(data);
      } finally {
        loading = false;
      }
    };

    const stopPolling = () => {
      if (interval !== undefined) {
        clearInterval(interval);
        interval = undefined;
      }
    };

    const startPolling = () => {
      if (document.hidden || interval !== undefined) return;
      load();
      interval = setInterval(load, 60000);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopPolling();
      else startPolling();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    startPolling();

    return () => {
      stopPolling();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const filtered = crypto.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-2">
        قیمت لحظه‌ای ارزهای دیجیتال
      </h2>
      <CryptoSearch value={search} onChange={setSearch} />
      <CryptoTable data={filtered} />
    </div>
  );
}
