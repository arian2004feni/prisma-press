import "dotenv/config";
import app from "./app";

const PORT = process.env.PORT;

async function main() {

  try {
    // await prisma.$connect();
    console.log("connected to db success");
    app.listen(PORT, () => {
      console.log(`server running on port: ${PORT}`);
    })
  } catch (error) {
    console.error("Error starting server:", error);
    // await prisma.$disconnect();
    process.exit(1);
  }

};

main();
