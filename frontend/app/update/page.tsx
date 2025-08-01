"use client";
import { useState } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function UpdatePage() {
  const [configId, setConfigId] = useState("");
  const [remark, setRemark] = useState("");

  const updateRemark = async () => {
    try {
      await axios.put(`http://localhost:8080/api/configurations/${configId}`, {
        remark,
      });
      alert("Remark updated successfully!");
    } catch (err) {
      alert("Update failed.");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <Input
        placeholder="Enter Configuration ID"
        value={configId}
        onChange={(e) => setConfigId(e.target.value)}
      />
      <Textarea
        placeholder="Enter remark"
        value={remark}
        onChange={(e) => setRemark(e.target.value)}
      />
      <Button
        className="cursor-pointer"
        variant={"outline"}
        onClick={updateRemark}
      >
        Submit
      </Button>
    </div>
  );
}
