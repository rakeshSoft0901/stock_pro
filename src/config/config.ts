import { registerAs } from '@nestjs/config';


export default registerAs('app', () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  uri: process.env.MONGO_URI,
  databaseName: process.env.DATABASE_NAME
}));


// export const Config = {
//   PORT: process.env.PORT,
//   MONGO_URI: process.env.MONGO_URI,
//   DATABASE_NAME: process.env.DATABASE_NAME
// }