import axios from "axios";


import {
  useEffect,
  useState,
} from "react";

type DashboardFilters = {
  developerId?: string;
  startDate?: string;
  endDate?: string;
};

export function getDashboard(
  initialFilters: DashboardFilters = {}
) {

  const [
    dashboardData,
    setDashboardData,
  ] = useState<any>(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  async function fetchDashboard(
    filters: DashboardFilters = {}
  ) {

    try {

      setLoading(true);

      setError("");

      const response =
        await axios.get(
          "http://localhost:5000/dashboard",
          {
            params: {
              developerId:
                filters.developerId,

              startDate:
                filters.startDate,

              endDate:
                filters.endDate,
            },
          }
        );
        console.log("response data is : ",response.data)
      setDashboardData(
        response.data
      );

    } catch (err) {

      setError(
        "Failed to fetch dashboard data"
      );

      console.error(err);

    } finally {

      setLoading(false);
    }
  }

  useEffect(() => {

    fetchDashboard(
      initialFilters
    );

  }, []);
  
  

  return {
    dashboardData,
    loading,
    error,
    fetchDashboard,
  };
}