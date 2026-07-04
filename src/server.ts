import app from "./app";
import config from "./config";
import { prisma } from "./lib/prisma";

const PORT = config.port;

async function main() {

  try {
    await prisma.$connect();
    console.log("connected to db success");
    app.listen(PORT, () => {
      console.log(`server running on port: ${PORT}`);
    })
  } catch (error) {
    console.error("Error starting server:", error);
    await prisma.$disconnect();
    process.exit(1);
  }

};

main();
