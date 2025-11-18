import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NewServer() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    ip_address: "",
    mac_address: "",
    memoryGB: "",
    storage_capacityGB: "",
    nickname: "",
  });

  const [error, setError] = useState("");

  const validate = () => {
    if (!/^\d+\.\d+\.\d+\.\d+$/.test(form.ip_address)) return "Hibás IP cím!";
    if (!/^[A-Fa-f0-9:]+$/.test(form.mac_address)) return "Hibás MAC cím!";
    if (Number(form.memoryGB) <= 0) return "Memória nem lehet 0!";
    if (Number(form.storage_capacityGB) <= 0) return "Tárhely nem lehet 0!";
    return "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);

    await fetch("http://localhost:3000/servers/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ip_address: form.ip_address,
        mac_address: form.mac_address,
        memoryGB: Number(form.memoryGB),
        storage_capacityGB: Number(form.storage_capacityGB),
        nickname: form.nickname || null,
      }),
    });

    nav("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Új szerver</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={submit}>
        <input
          placeholder="IP cím"
          value={form.ip_address}
          onChange={(e) => setForm({ ...form, ip_address: e.target.value })}
        />
        <br />

        <input
          placeholder="MAC cím"
          value={form.mac_address}
          onChange={(e) => setForm({ ...form, mac_address: e.target.value })}
        />
        <br />

        <input
          placeholder="Memória (GB)"
          type="number"
          value={form.memoryGB}
          onChange={(e) => setForm({ ...form, memoryGB: e.target.value })}
        />
        <br />

        <input
          placeholder="Tárhely (GB)"
          type="number"
          value={form.storage_capacityGB}
          onChange={(e) => setForm({ ...form, storage_capacityGB: e.target.value })}
        />
        <br />

        <input
          placeholder="Becenév (opcionális)"
          value={form.nickname}
          onChange={(e) => setForm({ ...form, nickname: e.target.value })}
        />
        <br />

        <button type="submit">Létrehozás</button>
      </form>
    </div>
  );
}
