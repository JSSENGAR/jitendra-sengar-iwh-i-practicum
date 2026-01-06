require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

const HUBSPOT_TOKEN = process.env.PRIVATE_APP_ACCESS_TOKEN;
const BASE_URL = "https://api.hubapi.com";

/*
CHANGE THIS:
Use your custom object type ID
Example: p_plants, p_pets, etc.
*/
const OBJECT_TYPE_ID = "CHANGE_THIS";

/*
CHANGE THESE:
Must match your custom object properties
*/
const PROPERTIES = ["name", "species", "age"];

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "pug");

/* ---------------- HOME PAGE ---------------- */
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/crm/v3/objects/${OBJECT_TYPE_ID}`,
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
        },
        params: {
          properties: PROPERTIES,
        },
      }
    );

    res.render("homepage", {
      title: "Homepage | Integrating With HubSpot I Practicum",
      records: response.data.results,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.send("Error loading homepage");
  }
});

/* ---------------- FORM PAGE ---------------- */
app.get("/update-cobj", (req, res) => {
  res.render("updates", {
    title: "Update Custom Object Form | Integrating With HubSpot I Practicum",
  });
});

/* ---------------- FORM SUBMIT ---------------- */
app.post("/update-cobj", async (req, res) => {
  try {
    await axios.post(
      `${BASE_URL}/crm/v3/objects/${OBJECT_TYPE_ID}`,
      {
        properties: {
          name: req.body.name,
          species: req.body.species,
          age: req.body.age,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.redirect("/");
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.send("Error creating record");
  }
});

/* ---------------- SERVER ---------------- */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
