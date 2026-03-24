const { sql } = require("@vercel/postgres");

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({
      error: "Method not allowed.",
    });
  }

  try {
    const result = await sql`
      SELECT name, image_source, extension_type
      FROM image_assets
      ORDER BY id ASC
    `;

    const assets = result.rows.reduce((assetMap, row) => {
      assetMap[row.name] = {
        image_source: row.image_source,
        extension_type: row.extension_type,
      };

      return assetMap;
    }, {});

    return response.status(200).json({ assets });
  } catch (error) {
    return response.status(500).json({
      error: "Unable to load image assets.",
      details: error instanceof Error ? error.message : "Unknown error.",
    });
  }
};