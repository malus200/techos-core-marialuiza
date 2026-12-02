class DatabaseSingleton {
    static instance = null;

    constructor() {
        if (DatabaseSingleton.instance) {
            return DatabaseSingleton.instance;
        }

        this.connectionConfig = {
            host: process.env.DB_HOST,
            database: process.env.DB_NAME
        };

        DatabaseSingleton.instance = this;
    }
}

module.exports = DatabaseSingleton;