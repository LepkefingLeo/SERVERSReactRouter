import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Server {
  id?: number;
  ip_address: string;
  mac_address: string;
  memoryGB: number;
  storage_capacityGB: number;
  nickname?: string;
}

export default function ServerList() {
  const [servers, setServers] = useState<Server[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/servers")
      .then((res) => res.json())
      .then((data: Server[]) => {
        setServers(data);
        console.log(data);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Szerverek</h1>
      <Link to="/newserver">+ Új szerver</Link>

      <table border={1} cellPadding={8} style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>IP</th>
            <th>MAC</th>
            <th>Memória</th>
            <th>Tárhely</th>
            <th>Becenév</th>
            <th>Művelet</th>
          </tr>
        </thead>
        <tbody>
          {servers.map((server) => (
            <tr key={server.id}>
              <td>{server.ip_address}</td>
              <td>{server.mac_address}</td>
              <td>{server.memoryGB} GB</td>
              <td>{server.storage_capacityGB} GB</td>
              <td>{server.nickname}</td>
              <td>
                <button
                  onClick={() => {
                    fetch(`http://localhost:3000/server/${server.id}`, {
                      method: "DELETE",
                    });
                    setServers(servers.filter((d) => d.id !== server.id));
                  }}
                >
                  Törlés
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
