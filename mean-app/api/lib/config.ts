export const config = {
  port: process.env.PORT || 3100,
  supportedPostCount: 15,
  databaseUrl: process.env.MONGODB_URI || 'mongodb+srv://<anawoj080221_db_user>:<dqlSeQJUet9NfR3d>@cluster0.citlwn8.mongodb.net/'
};

// mongo to jeden watek, ale mozna robic procesy i one nasluchuja rozne rzeczy
// procesy zombie?
