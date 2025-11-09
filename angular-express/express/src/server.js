import app from './app.js';
import { config } from './config/environments.js';
import db from './models/index.js';

const PORT = config.port;


(async () => {
  try {
    await db.sequelize.authenticate();
    console.log("Database connected.");

    // await db.sequelize.sync({ force: false });
    // console.log("----------NOTE------------------Tables altered according to models");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database error:", error);
  }
})();
