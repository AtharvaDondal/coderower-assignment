"use client";
import { useState } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ConfigPage() {
  const [configId, setConfigId] = useState("");
  const [matrix, setMatrix] = useState<string[][] | null>(null);

  const fetchData = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/configurations/${configId}`);
      setMatrix(res.data);
    } catch (err) {
      alert("Not Found or Error!");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <Input
        placeholder="Enter Configuration ID"
        value={configId}
        onChange={(e) => setConfigId(e.target.value)}
      />
      <Button className="cursor-pointer" variant={"outline"} onClick={fetchData}>Fetch Data</Button>

      {matrix && (
        <div className="border p-4 rounded-lg bg-gray-100">
          {matrix.map((row, rowIndex) => (
            <div key={rowIndex} className="flex space-x-4">
              {row.map((cell, cellIndex) => (
                <div key={cellIndex} className="p-2 bg-white rounded shadow">
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
