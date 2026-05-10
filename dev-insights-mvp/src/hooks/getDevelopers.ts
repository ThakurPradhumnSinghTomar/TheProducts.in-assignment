import axios from "axios";
import { useEffect, useState } from "react";

type Developer = {
  _id: string;
  name: string;
  role?: string;
};

export function getDevelopers() {
  const [developers, setDevelopers] = useState<Developer[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  async function fetchDevelopers() {
    try {
      setLoading(true);

      setError("");

      const response = await axios.get("http://localhost:5000/developers");

      setDevelopers(response.data);
    } catch (err) {
      setError("Failed to fetch developers");

      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDevelopers();
  }, []);

  return {
    developers,
    loading,
    error,
    fetchDevelopers,
  };
}
