import { Router } from "express";

import {
  developers
} from "../data/loadData.js";

const devrouter = Router();

devrouter.get("/", (req, res) => {

  const formattedDevelopers =
    developers.map((dev: any) => ({
      id: dev.developer_id,
      name: dev.developer_name
    }));

  return res.json(
    formattedDevelopers
  );
});

export default devrouter;